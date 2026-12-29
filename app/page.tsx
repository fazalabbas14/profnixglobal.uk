import { HomePage } from '@/src/site-pages/HomePage.jsx';
import { MarketProvider } from '@/src/hooks/MarketContext.jsx';

export default function Page() {
  return <MarketProvider><HomePage /></MarketProvider>;
}
