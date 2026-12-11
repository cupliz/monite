(function () {
    "use strict";

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
    var seg = function (a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

    function rng(seed) {
      return function () {
        seed |= 0; seed = seed + 0x6d2b79f5 | 0;
        var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }

    function svgEl(name, attrs, parent) {
      var e = document.createElementNS("http://www.w3.org/2000/svg", name);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      parent.appendChild(e);
      return e;
    }

    var pinnedQuery = window.matchMedia("(min-height: 560px)");
    var scanRoot = document.querySelector("[data-scan]");
    var scanTrack = document.querySelector("[data-scan-track]");
    var scanCanvas = document.querySelector("[data-scan-canvas]");
    var scanCtx = scanCanvas.getContext("2d");
    var scanStateEl = document.querySelector("[data-scan-state]");
    var scanStateWords = scanStateEl.querySelector("i");
    var scanDensity = document.querySelector("[data-scan-density]");
    var gaugeNeedle = document.querySelector("[data-gauge-needle]");
    var gaugeValue = document.querySelector("[data-gauge-value]");
    var scanCue = document.querySelector("[data-scan-cue]");
    var scan = { p: 0, target: 0, geo: null };

    /* Depths in metres and typical densities in g/cm3. Illustrative, not survey data. */
    var ORE_DEPTH = 860, ORE_HALF = 75, ORE_DENSITY = 4.2, VIEW_METRES = 260;
    var STRATA = [
      { name: "Transported cover", top: 0, density: 1.9, tint: "#b9a98c" },
      { name: "Sedimentary rock", top: 150, density: 2.4, tint: "#a58c6c" },
      { name: "Metamorphic rock", top: 420, density: 2.8, tint: "#8d7a66" },
      { name: "Mineralized zone", top: 720, density: 3.1, tint: "#3f6a9e" }
    ];
    var GAUGE_SWEEP = 130;
    var SCAN_BG = "#0b0b0b", SCAN_ACCENT = "#5a9df0";
    var SCAN_FONT = '10px "Geist Mono", ui-monospace, monospace';
    var WAVE_COUNT = 34, WAVE_RATE = 0.9, WAVE_BASE_HEIGHT = 520, STILL_TIME = 0.55;

    /* Pressure-wave rings: 1px white, always expanding, fading in near the source and out with distance.
       Every ring stays tangent to the source and opens downward. */
    function drawWaves(ctx, ox, oy, seconds, unit, top, bottom, W) {
      var phase = (seconds * WAVE_RATE) % 1;
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1;
      for (var i = 0; i < WAVE_COUNT; i++) {
        var x = i + phase;
        var alpha = 0.6 * Math.pow(Math.max(0, 1 - x / WAVE_COUNT), 1.3) * seg(0, 3.5, x);
        if (alpha < 0.002) continue;
        var radius = (14 * x + 0.84 * x * x) * unit, cy = oy + radius;
        var gap = Math.max(0, cy - bottom, top - cy), span = Math.max(ox, W - ox);
        if (radius < gap || radius > Math.hypot(span, Math.max(Math.abs(top - cy), Math.abs(bottom - cy)))) continue;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(ox, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function densityAt(m) {
      if (Math.abs(m - ORE_DEPTH) < ORE_HALF) return ORE_DENSITY;
      for (var i = STRATA.length - 1; i >= 0; i--) if (m >= STRATA[i].top) return STRATA[i].density;
      return STRATA[0].density;
    }

    function blobPath(cx, cy, rx, ry) {
      return "M" + (cx - rx) + " " + cy +
        "C" + (cx - rx * .8) + " " + (cy - ry * 1.1) + " " + (cx - rx * .1) + " " + (cy - ry * 1.25) + " " + (cx + rx * .35) + " " + (cy - ry * .85) +
        "S" + (cx + rx * 1.1) + " " + (cy - ry * .35) + " " + (cx + rx) + " " + (cy + ry * .2) +
        "S" + (cx + rx * .3) + " " + (cy + ry * 1.1) + " " + (cx - rx * .25) + " " + (cy + ry * .85) +
        "S" + (cx - rx * 1.15) + " " + (cy + ry * .55) + " " + (cx - rx) + " " + cy + "Z";
    }

    function buildGaugeTicks() {
      var group = document.querySelector("[data-gauge-ticks]");
      for (var i = 0; i <= 20; i++) {
        var major = i % 5 === 0, angle = (-GAUGE_SWEEP + i / 20 * GAUGE_SWEEP * 2) * Math.PI / 180;
        var r1 = major ? 37 : 40, r2 = 44;
        svgEl("line", {
          x1: (Math.sin(angle) * r1).toFixed(2), y1: (-Math.cos(angle) * r1).toFixed(2),
          x2: (Math.sin(angle) * r2).toFixed(2), y2: (-Math.cos(angle) * r2).toFixed(2),
          "stroke-width": major ? 1.25 : .75
        }, group);
      }
    }

    function buildScan() {
      var W = scanCanvas.clientWidth, H = scanCanvas.clientHeight;
      if (!W || !H) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (scan.geo && scan.geo.W === W && scan.geo.H === H) return;
      scanCanvas.width = Math.round(W * dpr);
      scanCanvas.height = Math.round(H * dpr);

      var rand = rng(11), scale = H / VIEW_METRES, cx = W / 2;
      var worldBottom = (ORE_DEPTH * scale) + H * 0.62;
      var border = function (i, x) {
        if (i >= STRATA.length) return worldBottom;
        var amp = i ? 1 : 0.5;
        return STRATA[i].top * scale + amp * (12 * Math.sin(x * 0.0061 + i * 1.9) + 6 * Math.sin(x * 0.019 - i));
      };
      var oreY = ORE_DEPTH * scale, oreRx = Math.min(W * 0.2, 300), oreRy = ORE_HALF * scale;
      var inOre = function (x, y) {
        var dx = (x - cx) / (oreRx * 1.06), dy = (y - oreY) / (oreRy * 1.1);
        return dx * dx + dy * dy < 1;
      };
      var trace = function (path, top, bottom, fn, stepX, gaps) {
        var pen = false, gapEnd = -1;
        for (var x = 0; x <= W + stepX; x += stepX) {
          var y = fn(x);
          if (gaps && x > gapEnd && rand() < gaps) gapEnd = x + 30 + rand() * 120;
          var ok = x > gapEnd && y > border(top, x) + 2 && y < border(bottom, x) - 2;
          if (ok) { if (pen) path.lineTo(x, y); else path.moveTo(x, y); }
          pen = ok;
        }
      };

      var layers = STRATA.map(function (layer, i) {
        var fill = new Path2D(), x, y;
        for (x = 0; x <= W + 16; x += 16) { if (x) fill.lineTo(x, border(i, x)); else fill.moveTo(x, border(i, x)); }
        for (x = W + 16; x >= 0; x -= 16) fill.lineTo(x, border(i + 1, x));
        fill.closePath();
        return { fill: fill, tint: layer.tint, y0: layer.top * scale - 24, y1: i + 1 < STRATA.length ? STRATA[i + 1].top * scale + 24 : worldBottom, lines: new Path2D(), dots: new Path2D(), lineAlpha: 0.3 };
      });

      /* Cover: loose stipple and pebbles. */
      var cover = layers[0], coverH = STRATA[1].top * scale, n = Math.round(W * coverH / 62), i, px, py, s;
      for (i = 0; i < n; i++) {
        px = rand() * W; py = rand() * coverH;
        if (py < border(0, px) + 3 || py > border(1, px) - 2) continue;
        s = 0.8 + rand() * 0.9;
        cover.dots.rect(px, py, s, s);
        if (rand() < 0.035) {
          var pr = 2.5 + rand() * 4;
          cover.lines.moveTo(px + pr, py);
          cover.lines.ellipse(px, py, pr, pr * (0.6 + rand() * 0.3), rand() * 3, 0, Math.PI * 2);
        }
      }
      cover.lineAlpha = 0.3;

      /* Sedimentary: flat, broken bedding. */
      var sed = layers[1];
      for (var y0 = STRATA[1].top * scale - 20; y0 < STRATA[2].top * scale + 20; y0 += 8 + rand() * 11) {
        (function (base, phase) {
          trace(sed.lines, 1, 2, function (x) { return base + 5 * Math.sin(x * 0.006 + phase) + 2 * Math.sin(x * 0.021 + phase * 2) + 9 * Math.sin(x * 0.0061 + 3.8) * 0.6; }, 14, 0.012);
        })(y0, rand() * 6);
      }
      sed.lineAlpha = 0.24;

      /* Metamorphic: tight folded foliation. */
      var meta = layers[2];
      for (var y1 = STRATA[2].top * scale - 50; y1 < STRATA[3].top * scale + 50; y1 += 9) {
        (function (base) {
          trace(meta.lines, 2, 3, function (x) { return base + 30 * Math.sin(x * 0.0078 + base * 0.0045) + 9 * Math.sin(x * 0.029 + base * 0.011); }, 7, 0);
        })(y1);
      }
      meta.lineAlpha = 0.18;

      /* Mineralized zone: fractures around the body. */
      var zone = layers[3], zoneTop = STRATA[3].top * scale, count = Math.round(W * (worldBottom - zoneTop) / 760);
      for (i = 0; i < count; i++) {
        px = rand() * W; py = zoneTop + rand() * (worldBottom - zoneTop);
        if (py < border(3, px) + 6 || inOre(px, py)) continue;
        var len = 6 + rand() * 18, ang = (rand() < 0.5 ? 0.6 : -0.7) + rand() * 0.5;
        zone.lines.moveTo(px, py);
        zone.lines.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len);
      }
      zone.lineAlpha = 0.3;

      var veins = new Path2D();
      for (i = 0; i < 18; i++) {
        var a = rand() * Math.PI * 2, vx = cx + Math.cos(a) * oreRx * 0.9, vy = oreY + Math.sin(a) * oreRy * 0.9;
        veins.moveTo(vx, vy);
        for (var v = 0; v < 9; v++) {
          a += (rand() - 0.5) * 0.9;
          vx += Math.cos(a) * (14 + rand() * 18);
          vy += Math.sin(a) * (10 + rand() * 14);
          if (vy < border(3, vx) + 4) break;
          veins.lineTo(vx, vy);
        }
      }

      var boundaries = STRATA.map(function (layer, idx) {
        var path = new Path2D();
        for (var x = 0; x <= W + 12; x += 12) { if (x) path.lineTo(x, border(idx, x)); else path.moveTo(x, border(idx, x)); }
        return path;
      });

      /* Rock textures never change, so each layer is rasterised once and only moved on scroll. */
      layers.forEach(function (layer, idx) {
        var bitmap = document.createElement("canvas");
        bitmap.width = Math.round(W * dpr);
        bitmap.height = Math.round((layer.y1 - layer.y0) * dpr);
        var c = bitmap.getContext("2d");
        c.scale(dpr, dpr);
        c.translate(0, -layer.y0);
        c.lineCap = "round";
        c.globalAlpha = 0.13;
        c.fillStyle = layer.tint;
        c.fill(layer.fill);
        c.globalAlpha = 0.62;
        c.fillStyle = "#fff";
        c.fill(layer.dots);
        c.globalAlpha = layer.lineAlpha;
        c.strokeStyle = "#fff";
        c.lineWidth = 1;
        c.stroke(layer.lines);
        layer.bitmap = bitmap;
        layer.fill = layer.dots = layer.lines = null;
      });

      var groundClip = new Path2D(boundaries[0]);
      groundClip.lineTo(W + 12, worldBottom + H);
      groundClip.lineTo(0, worldBottom + H);
      groundClip.closePath();

      scan.geo = {
        W: W, H: H, dpr: dpr, scale: scale, cx: cx, oreY: oreY, oreRx: oreRx, oreRy: oreRy, border: border,
        layers: layers, veins: veins, boundaries: boundaries, groundClip: groundClip,
        ore: [[1, "#2a78d6"], [.66, "#1b5caf"], [.34, "#0f4c9e"]].map(function (grade) {
          return { path: new Path2D(blobPath(cx + (1 - grade[0]) * oreRx * .12, oreY + (1 - grade[0]) * oreRy * .1, oreRx * grade[0], oreRy * grade[0])), color: grade[1] };
        }),
        waveMask: (function () {
          var mask = new Path2D();
          mask.rect(-W, -H * 8, W * 3, worldBottom + H * 16);
          mask.addPath(new Path2D(blobPath(cx, oreY, oreRx, oreRy)));
          return mask;
        })(),
        vehicleScale: clamp(W * 0.052, 46, 72) / 64,
        vehicle: {
          sensor: new Path2D("M26 -5Q26 -7 28 -7H38Q40 -7 40 -5V1H26Z"),
          rack: new Path2D("M21 -.5H47V1H21Z"),
          body: new Path2D("M1 18V10Q1 9 3 9H13L17 2Q18 1 20 1H50Q52 1 53 3L55 9 61 10Q63 10.5 63 13V18Z"),
          glass: new Path2D("M20 3.5H31V9H16.5ZM34 3.5H50Q50.8 3.5 51 4.2L52.2 9H34Z")
        },
        logX: W >= 700 ? W - Math.min(W * 0.13, 170) : null,
        logW: Math.min(W * 0.1, 130)
      };
    }

    function scanLabel(ctx, text, x, y, color, align) {
      ctx.font = SCAN_FONT;
      ctx.textAlign = align || "left";
      ctx.lineWidth = 4;
      ctx.strokeStyle = SCAN_BG;
      ctx.strokeText(text, x, y);
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
    }

    function updateScan(p, seconds) {
      var g = scan.geo;
      if (!g) return;

      var ctx = scanCtx, W = g.W, H = g.H, scale = g.scale, cx = g.cx;
      var oreTop = ORE_DEPTH - ORE_HALF;
      var descend = clamp((p - 0.04) / 0.76, 0, 1), settle = seg(0.8, 0.98, p);
      var approachY = H * (0.3 + 0.32 * seg(0.04, 0.18, p));
      var offsetA = approachY - oreTop * descend * scale, offsetB = H * 0.5 - ORE_DEPTH * scale;
      var offset = offsetA + (offsetB - offsetA) * settle, top = -offset, bottom = H - offset;
      var depth = oreTop * descend + (ORE_DEPTH - oreTop) * settle;
      var scanY = approachY + (H + 12 - approachY) * settle;
      var labelY = approachY + (H * 0.5 - approachY) * settle;
      var depthY = depth * scale + offset;
      var roadY = g.border(0, cx), started = seg(0.01, 0.07, p);

      ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(0, offset);
      ctx.lineCap = "round";

      g.layers.forEach(function (layer) {
        if (layer.y1 < top || layer.y0 > bottom) return;
        ctx.drawImage(layer.bitmap, 0, layer.y0, W, layer.y1 - layer.y0);
      });

      ctx.globalAlpha = 1;
      g.boundaries.forEach(function (path, i) {
        var y = STRATA[i].top * scale;
        if (y < top - 30 || y > bottom + 30) return;
        ctx.globalAlpha = i ? 0.82 : 1;
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = i ? 1 : 1.5;
        ctx.stroke(path);
      });

      if (bottom > STRATA[3].top * scale) {
        ctx.globalAlpha = 0.75;
        ctx.strokeStyle = SCAN_ACCENT;
        ctx.lineWidth = 1;
        ctx.stroke(g.veins);
        ctx.globalAlpha = 1;
        g.ore.forEach(function (grade) {
          ctx.fillStyle = grade.color;
          ctx.fill(grade.path);
          ctx.globalAlpha = 0.4;
          ctx.strokeStyle = "#fff";
          ctx.stroke(grade.path);
          ctx.globalAlpha = 1;
        });

      }

      /* Survey vehicle on the surface, directly above the target. */
      if (roadY > top - 80) {
        var slope = Math.atan((g.border(0, cx + 12) - g.border(0, cx - 12)) / 24);
        ctx.globalAlpha = 1;
        ctx.save();
        ctx.translate(cx, roadY);
        ctx.rotate(slope);
        ctx.scale(g.vehicleScale, g.vehicleScale);
        ctx.translate(-32, -23);
        var car = g.vehicle;
        ctx.fillStyle = SCAN_ACCENT; ctx.fill(car.sensor);
        ctx.fillStyle = "#fff"; ctx.fill(car.rack); ctx.fill(car.body);
        ctx.fillStyle = SCAN_BG; ctx.fill(car.glass);
        [14, 50].forEach(function (wheel) {
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(wheel, 18, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = SCAN_BG; ctx.beginPath(); ctx.arc(wheel, 18, 2, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
      }

      /* Depth ruler and layer names travel with the ground. */
      ctx.globalAlpha = 1;
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1;
      for (var m = 0; m <= 1200; m += 25) {
        var ty = m * scale;
        if (ty < top - 12 || ty > bottom + 12) continue;
        ctx.globalAlpha = m % 100 === 0 ? 0.9 : 0.45;
        ctx.beginPath();
        ctx.moveTo(0, ty);
        ctx.lineTo(m % 100 === 0 ? 11 : 6, ty);
        ctx.stroke();
        if (m % 100 === 0 && Math.abs(ty + offset - depthY + 12) > 16) { ctx.globalAlpha = 0.8; scanLabel(ctx, m + " m", 16, ty, "#fff"); }
      }
      ctx.globalAlpha = 1;
      STRATA.forEach(function (layer, i) {
        var y = g.border(i, 90) + 18;
        if (y < top - 12 || y > bottom + 12) return;
        scanLabel(ctx, layer.name.toUpperCase(), 72, y, "#fff");
      });
      if (W >= 700) scanLabel(ctx, "GRAVIO SURVEY VEHICLE", cx + 34 * g.vehicleScale + 12, roadY - 14, "#fff");
      ctx.restore();

      /* Density log, drawn only for ground the scan has passed. */
      ctx.globalAlpha = 1;
      ctx.lineCap = "butt";
      if (g.logX !== null) {
        var logPos = function (rho) { return g.logX + (rho - 1.7) / (ORE_DENSITY - 1.7) * g.logW; };
        ctx.textBaseline = "alphabetic";
        scanLabel(ctx, "DENSITY LOG", g.logX - 10, 20, "#fff", "right");
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        var penDown = false;
        for (var dm = 0; dm <= depth; dm += 3) {
          var sy = dm * scale + offset;
          if (sy < -6) continue;
          var lx = logPos(densityAt(dm));
          if (penDown) ctx.lineTo(lx, sy); else { ctx.moveTo(lx, sy); penDown = true; }
        }
        ctx.lineTo(logPos(densityAt(depth)), depthY);
        ctx.stroke();
      }

      /* Scan line: ground below it is still unresolved. */
      ctx.fillStyle = SCAN_BG;
      ctx.globalAlpha = 0.6;
      ctx.fillRect(0, scanY, W, Math.max(0, H - scanY));
      ctx.globalAlpha = 1;
      var glow = ctx.createLinearGradient(0, scanY - 70, 0, scanY);
      glow.addColorStop(0, "rgba(90,157,240,0)");
      glow.addColorStop(1, "rgba(90,157,240,.2)");
      /* Air above the ground stays clean: the scan only appears once the descent begins. */
      ctx.globalAlpha = (1 - seg(0.7, 1, settle)) * started;
      ctx.fillStyle = glow;
      ctx.fillRect(0, scanY - 70, W, 70);
      ctx.globalAlpha = started;
      ctx.fillStyle = SCAN_ACCENT;
      ctx.fillRect(0, scanY - 0.75, W, 1.5);
      ctx.globalAlpha = 1;

      if (g.logX !== null) {
        ctx.beginPath();
        ctx.arc(g.logX + (densityAt(depth) - 1.7) / (ORE_DENSITY - 1.7) * g.logW, depthY, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = SCAN_ACCENT;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.moveTo(cx + 0.5, Math.max(0, g.border(0, cx) + offset));
      ctx.lineTo(cx + 0.5, depthY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = started;
      ctx.save();
      ctx.translate(cx, depthY);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3.5, -3.5, 7, 7);
      ctx.restore();
      ctx.globalAlpha = 1;

      /* Rings sit over the veil so they stay crisp at every depth, and pass behind the body. */
      ctx.save();
      ctx.translate(0, offset);
      ctx.save();
      ctx.clip(g.groundClip);
      ctx.clip(g.waveMask, "evenodd");
      var waveUnit = H / WAVE_BASE_HEIGHT;
      drawWaves(ctx, cx, roadY, seconds, waveUnit, top, bottom, W);
      ctx.restore();

      /* The wavefront wall lies along the ground under the vehicle. */
      ctx.beginPath();
      ctx.rect(cx - H * 0.5, roadY - 40, H, 80);
      ctx.clip();
      ctx.strokeStyle = SCAN_ACCENT;
      ctx.lineWidth = 1.5;
      ctx.stroke(g.boundaries[0]);
      ctx.restore();

      ctx.textBaseline = "middle";
      scanLabel(ctx, Math.round(depth) + " m", 16, depthY - 12, SCAN_ACCENT);

      /* Readouts. */
      var word = depth < 6 ? 0 : depth >= ORE_DEPTH - ORE_HALF ? 5 : depth >= 720 ? 4 : depth >= 420 ? 3 : depth >= 150 ? 2 : 1;
      scanStateWords.style.setProperty("--s", word);
      var compact = W < 700, labelX = cx + g.oreRx * 1.12 + (compact ? 6 : 14);
      scanStateEl.style.transform = "translate(" + labelX.toFixed(1) + "px," + (labelY - 26).toFixed(1) + "px)";
      scanDensity.style.transform = "translate(" + labelX.toFixed(1) + "px," + (labelY + 8 - 14 * settle).toFixed(1) + "px)";
      scanDensity.textContent = (compact ? "" : "Density ") + densityAt(depth).toFixed(1) + " g/cm\u00b3";
      gaugeNeedle.setAttribute("transform", "rotate(" + (-GAUGE_SWEEP + depth / ORE_DEPTH * GAUGE_SWEEP * 2).toFixed(2) + ")");
      gaugeValue.textContent = Math.round(depth);
    }

    function isPinned() { return !reduced && pinnedQuery.matches; }

    function readScroll() {
      if (isPinned()) {
        var track = scanTrack.getBoundingClientRect();
        scan.target = clamp(-track.top / (track.height - window.innerHeight), 0, 1);
      } else {
        scan.target = 1;
      }
    }

    function frame(now) {
      readScroll();
      scan.p += (scan.target - scan.p) * 0.14;
      if (Math.abs(scan.target - scan.p) < 0.0003) scan.p = scan.target;
      scanCue.classList.toggle("is-off", scan.p > 0.03 || !isPinned());
      updateScan(scan.p, now / 1000);
      requestAnimationFrame(frame);
    }

    function layout() {
      scanRoot.classList.toggle("atom-scan--pinned", isPinned());
      buildScan();
      readScroll();
      if (reduced) {
        scan.p = scan.target;
        scanCue.classList.add("is-off");
        updateScan(scan.p, STILL_TIME);
      }
    }

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 120);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

    buildGaugeTicks();
    layout();
    scan.p = scan.target;
    if (!reduced) requestAnimationFrame(frame);
  })();
