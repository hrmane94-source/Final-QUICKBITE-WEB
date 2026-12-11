import { useCallback, useEffect, useState } from 'react';
import { OpeningCurtain } from './components/OpeningCurtain';
import { Navbar } from './components/Navbar';
import CanteenLanding from './canteen-landing/CanteenLanding';
import { CampusTickerStrip } from './components/CampusTickerStrip';
import { LiveSimulatorSection } from './components/LiveSimulatorSection';
import { MenuShowcaseSection } from './components/MenuShowcaseSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FaqContactSection } from './components/FaqContactSection';
import { PolicyDocumentView } from './components/PolicyDocumentView';
import { Footer } from './components/Footer';
import { parseRouteFromHash, updateTrayQuantity, type AppRoute } from './utils/orderLogic';

const INTRO_SESSION_KEY = 'quickbite_intro_seen_v5';

const DEFAULT_SIMULATOR_TRAY: Record<string, number> = {
  'mumbai-vada-pav': 1,
  'cutting-masala-chai': 1,
};

function shouldSkipInitialIntro(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
}

export default function App() {
  const [introRunKey, setIntroRunKey] = useState(0);
  const [introActive, setIntroActive] = useState<boolean>(() => !shouldSkipInitialIntro());
  const [introIsReplay, setIntroIsReplay] = useState<boolean>(false);
  const [heroRevealed, setHeroRevealed] = useState<boolean>(() => shouldSkipInitialIntro());

  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return 'home';
    return parseRouteFromHash(window.location.hash).route;
  });

  const [trayQuantities, setTrayQuantities] = useState<Record<string, number>>(
    DEFAULT_SIMULATOR_TRAY,
  );

  const handleRevealHero = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    setHeroRevealed(true);
    setIntroActive(false);
  }, []);

  const handleSkipIntro = useCallback(() => {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    setHeroRevealed(true);
    setIntroActive(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (route !== 'home') {
      window.location.hash = '#home';
      setRoute('home');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHeroRevealed(false);
    setIntroIsReplay(true);
    setIntroActive(true);
    setIntroRunKey((prev) => prev + 1);
  }, [route]);

  const navigateToHash = useCallback((hash: string) => {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    const parsed = parseRouteFromHash(hash);
    setRoute(parsed.route);

    if (parsed.route !== 'home' || parsed.sectionAnchor === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (parsed.sectionAnchor) {
      window.setTimeout(() => {
        const el = document.getElementById(parsed.sectionAnchor!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseRouteFromHash(window.location.hash);
      setRoute(parsed.route);
      if (parsed.route !== 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      } else if (parsed.sectionAnchor && parsed.sectionAnchor !== 'top') {
        const el = document.getElementById(parsed.sectionAnchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleUpdateTray = useCallback((itemId: string, delta: number) => {
    setTrayQuantities((prev) => updateTrayQuantity(prev, itemId, delta));
  }, []);

  const handleResetTray = useCallback(() => {
    setTrayQuantities(DEFAULT_SIMULATOR_TRAY);
  }, []);

  return (
    <div
      data-testid="quickbite-app"
      data-intro-active={introActive ? 'true' : 'false'}
      data-curtain-complete={heroRevealed ? 'true' : 'false'}
      data-route={route}
      className="min-h-screen bg-[#FAF9F4] text-[#1A1716]"
    >
      <OpeningCurtain
        active={introActive}
        isReplay={introIsReplay}
        runKey={introRunKey}
        onRevealHero={handleRevealHero}
        onComplete={handleIntroComplete}
        onSkip={handleSkipIntro}
      />

      {/* Chiaroscuro Deep Espresso-Obsidian Hero & Live 3D Stage */}
      <div className="relative overflow-hidden bg-[#0E0B0A] text-[#FAF9F4]">
        {/* Architectural dot-matrix grid + Flame-Red/Saffron radial light blooms */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 qb-dot-matrix opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(217,43,36,0.22) 0%, rgba(245,158,11,0.12) 45%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-12 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(245,158,11,0.14) 0%, rgba(217,43,36,0.14) 48%, transparent 74%)',
          }}
        />

        <Navbar
          currentRoute={route}
          onNavigate={navigateToHash}
          onReplayIntro={handleReplayIntro}
        />
      </div>

      {route === 'home' && (
        <CanteenLanding onOrderNow={() => navigateToHash('#simulator')} />
      )}

      {route !== 'home' ? (
        <PolicyDocumentView route={route} onNavigate={navigateToHash} />
      ) : (
        <main>
          <CampusTickerStrip />

          <LiveSimulatorSection
            quantities={trayQuantities}
            onUpdateQuantity={handleUpdateTray}
            onResetTray={handleResetTray}
          />

          <MenuShowcaseSection
            quantities={trayQuantities}
            onAddToSimulator={(id) => handleUpdateTray(id, 1)}
            onJumpToSimulator={() => navigateToHash('#simulator')}
          />

          <HowItWorksSection />

          <FaqContactSection />
        </main>
      )}

      <Footer onNavigate={navigateToHash} />
    </div>
  );
}
