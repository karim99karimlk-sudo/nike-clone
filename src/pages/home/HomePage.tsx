import { HeroBanner } from './HeroBanner';
import { ShopBySport } from './ShopBySport';
import { TopPicksJordan } from './TopPicksJordan';
import { MemberBanner } from './MemberBanner';

export function HomePage() {
  return (
    <main className="w-full">
      <HeroBanner />
      <ShopBySport />
      <TopPicksJordan />
      <div className="max-w-[1360px] mx-auto px-5 sm:px-7 pt-14">
        <MemberBanner />
      </div>
    </main>
  );
}

export default HomePage;
