import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { CitraahaIconSvg, CitraahaWordmark } from './CitraahaBrand';

export type SectionId = 'origin' | 'ritual' | 'purity' | 'kiosk';

interface NavbarProps {
  activeSection: SectionId;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenPartnerModal: () => void;
}

const NAV_ITEMS: Array<{ id: SectionId; label: string; href: string }> = [
  { id: 'origin', label: 'Origin', href: '#origin' },
  { id: 'ritual', label: 'Ritual', href: '#ritual' },
  { id: 'purity', label: 'Purity', href: '#purity' },
  { id: 'kiosk', label: 'Kiosk', href: '#kiosk' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isDark,
  onToggleTheme,
  onOpenPartnerModal,
}) => {
  return (
    <header className="fixed top-3 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto h-14 sm:h-16 px-4 sm:px-6 rounded-2xl liquid-glass pointer-events-auto flex items-center justify-between gap-4 sm:gap-8 transition-colors duration-300">
        {/* Zone 1: Brand Lockup (single line, no clutter) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B16] rounded-lg"
          aria-label="Citraaha home"
        >
          <CitraahaIconSvg size={26} />
          <CitraahaWordmark size="sm" />
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B16] rounded ${
                  active
                    ? 'text-[#F47B16] dark:text-[#FF861F]'
                    : 'text-[#0D253F]/75 dark:text-[#B8D0EB] hover:text-[#0D253F] dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#F47B16] dark:bg-[#FF861F] transition-transform duration-300 origin-center ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to Sunlit Hygiene (Light)' : 'Switch to Midnight Citrus (Dark)'}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#0D253F]/10 dark:border-white/15 bg-white/70 dark:bg-[#0D2036]/80 text-[#0D253F] dark:text-[#FFD89B] hover:border-[#F47B16]/50 transition-all duration-200 glass-sheen cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B16]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenPartnerModal}
            className="px-3.5 sm:px-5 py-2.5 rounded-xl bg-[#0D253F] dark:bg-[#FF861F] hover:bg-[#1E5AA8] dark:hover:bg-[#F47B16] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer glass-sheen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B16]"
          >
            <span className="hidden sm:inline">Bring Citraaha to Your Space</span>
            <span className="sm:hidden">Partner with Us</span>
          </button>
        </div>
      </div>
    </header>
  );
};
