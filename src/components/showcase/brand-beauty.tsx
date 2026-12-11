import { PageHead as BeautyBrandHead } from './beauty-brand';
export { default, htmlClass, bodyClass } from './beauty-brand';

export const title = 'Brand Beauty – monite.id';

export function PageHead() {
  return (
    <BeautyBrandHead
      canonical="https://monite.id/brand-beauty"
      pageTitle="Brand Beauty"
    />
  );
}
