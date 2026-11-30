import { HeroBanner } from './HeroBanner';
import { ProductCatalog } from './ProductCatalog';
import { MemberBanner } from './MemberBanner';

export function HomePage() {
  return (
    <main className="max-w-[1360px] mx-auto px-7">
      <HeroBanner />
      <ProductCatalog />
      <MemberBanner />
    </main>
  );
}

export default HomePage;
