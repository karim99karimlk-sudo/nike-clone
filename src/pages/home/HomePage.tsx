import { HeroBanner } from './HeroBanner';
import { ShopBySport } from './ShopBySport';
import { ProductCatalog } from './ProductCatalog';
import { MemberBanner } from './MemberBanner';

export function HomePage() {
  return (
    <main className="w-full">
      <HeroBanner />
      <ShopBySport />
      <div id="catalog" className="max-w-[1360px] mx-auto px-5 sm:px-7 pt-14 scroll-mt-20">
        <ProductCatalog />
        <MemberBanner />
      </div>
    </main>
  );
}

export default HomePage;
