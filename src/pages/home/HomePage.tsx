import { HeroBanner } from './HeroBanner';
import { ShopBySport } from './ShopBySport';
import { TopPicksJordan } from './TopPicksJordan';

export function HomePage() {
  return (
    <main className="w-full">
      <HeroBanner />
      <ShopBySport />
      <TopPicksJordan />
    </main>
  );
}
