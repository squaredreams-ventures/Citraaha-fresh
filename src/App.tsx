import { useEffect, useState } from 'react';
import { Navbar, type SectionId } from './components/Navbar';
import { HeroFold } from './components/HeroFold';
import { GlobalHarvestFold } from './components/GlobalHarvestFold';
import { NutritionComparisonFold } from './components/NutritionComparisonFold';
import { KioskShowcaseFold } from './components/KioskShowcaseFold';
import { PartnerFooterFold } from './components/PartnerFooterFold';
import { PartnerModal, type ModalMode } from './components/PartnerModal';
import { FeedbackPage } from './components/FeedbackPage';
import { QrStandeePage } from './components/QrStandeePage';
import { parseAppRoute, type AppRoute } from './utils/feedbackLogic';

function readInitialDark(): boolean {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark');
  }
  return false;
}

function readInitialRoute(): AppRoute {
  if (typeof window !== 'undefined') {
    return parseAppRoute(window.location.hash);
  }
  return 'home';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(readInitialDark);
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [activeSection, setActiveSection] = useState<SectionId>('origin');
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('citraaha-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  // Listen for hash route changes (#/feedback, #/qr-standee, or home showcase anchors)
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseAppRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (nextRoute: AppRoute) => {
    const nextHash =
      nextRoute === 'feedback'
        ? '#/feedback'
        : nextRoute === 'qr-standee'
          ? '#/qr-standee'
          : '#top';

    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // Track active scrollytelling fold for top navbar indicator when on main showcase
  useEffect(() => {
    if (route !== 'home') return;
    const ids: SectionId[] = ['origin', 'ritual', 'purity', 'kiosk'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [route]);

  if (route === 'feedback') {
    return (
      <div
        data-theme={isDark ? 'dark' : 'light'}
        className="min-h-screen bg-white dark:bg-[#071321] text-[#0D253F] dark:text-[#F8FAFC] transition-colors duration-300"
      >
        <FeedbackPage
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onNavigate={handleNavigate}
        />
      </div>
    );
  }

  if (route === 'qr-standee') {
    return (
      <div
        data-theme={isDark ? 'dark' : 'light'}
        className="min-h-screen bg-white dark:bg-[#071321] text-[#0D253F] dark:text-[#F8FAFC] transition-colors duration-300"
      >
        <QrStandeePage
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onNavigate={handleNavigate}
        />
      </div>
    );
  }

  return (
    <div
      data-theme={isDark ? 'dark' : 'light'}
      className="min-h-screen bg-white dark:bg-[#071321] text-[#0D253F] dark:text-[#F8FAFC] transition-colors duration-300"
    >
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenPartnerModal={() =>
          setModalMode({ type: 'inquiry', intent: 'general' })
        }
      />

      <main>
        {/* Fold 1: The Theatrical Reveal (3D Wireframe-to-Solid Teardrop Hero) */}
        <HeroFold isDark={isDark} />

        {/* Fold 2: Global Harvest World Map + 5-Step Transparent Process & Signature Serve */}
        <GlobalHarvestFold />

        {/* Fold 3: Zero Waste, Pure Nutrition & Visual-First Comparison */}
        <NutritionComparisonFold />

        {/* Fold 4: 3D Teardrop Kiosk Morph + 5-Venue Single-Frame Showcase */}
        <KioskShowcaseFold isDark={isDark} />
      </main>

      {/* Fold 5: Minimalist Partner & Experience Footer */}
      <PartnerFooterFold
        onOpenInquiry={(intent) => setModalMode({ type: 'inquiry', intent })}
        onOpenLocations={() => setModalMode({ type: 'locations' })}
        onOpenFeedback={() => handleNavigate('feedback')}
        onOpenQrStandee={() => handleNavigate('qr-standee')}
      />

      <PartnerModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
