export const title = 'Page – monite.id';
export const htmlClass = '';
export const bodyClass = '';

export function PageHead() {
  return (
    <style>{`
    body { margin: 0; font-family: system-ui, sans-serif; }
    main { max-width: 75rem; margin: auto; padding: 40px 24px 80px; }
  `}</style>
  );
}

export default function Page() {
  return (
    <main id="MainContent">
      <h1>Page</h1>
    </main>
  );
}
