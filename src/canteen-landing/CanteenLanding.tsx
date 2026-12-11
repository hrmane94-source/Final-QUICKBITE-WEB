import { useEffect, useRef } from 'react';
import './styles/base.css';
import './styles/hero.css';
import './styles/ribbon.css';
import './styles/about.css';
import './styles/conveyor.css';
import './styles/menu.css';
import './styles/delivery.css';
import './styles/reviews.css';
import './styles/faq.css';
import './styles/order.css';
import './styles/footer.css';

import Hero from './components/Hero';
import Ribbon from './components/Ribbon';
import About from './components/About';
import Conveyor from './components/Conveyor';
import Menu from './components/Menu';
import Delivery from './components/Delivery';
import Reviews from './components/Reviews';
import Faq from './components/Faq';
import Order from './components/Order';
import Footer from './components/Footer';
import { boot } from './motion/boot';

export function CanteenLanding({ onOrderNow }: { onOrderNow: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    return boot(el);
  }, []);

  return (
    <div ref={rootRef} className="hs-root">
      <div className="hs-page" id="hs-top">
        <Hero onOrderNow={onOrderNow} />
        <Ribbon />
        <About />
        <Conveyor />
        <Menu onOrderNow={onOrderNow} />
        <Delivery />
        <Reviews />
        <Faq />
        <Order onOrderNow={onOrderNow} />
      </div>
      <Footer onOrderNow={onOrderNow} />
    </div>
  );
}

export default CanteenLanding;
