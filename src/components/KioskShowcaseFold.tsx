import React, { useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import { MapPin, PlugZap, Ruler } from 'lucide-react';
import { KIOSK_VENUES, type KioskVenue } from '../data/citraahaData';
import { computeKioskMorphStage } from '../utils/scrollytelling';
import { KioskEvolutionStage } from './KioskEvolutionStage';

interface KioskShowcaseFoldProps {
  isDark: boolean;
}

const MORPH_STAGES = [
  {
    id: 'logo',
    number: '01',
    label: 'Citraaha Icon Logo',
    shortLabel: 'Logo',
    progress: 0.08,
    copy: 'Every curve begins with the exact geometry of the official Citraaha: teardrop mark.',
  },
  {
    id: 'wireframe',
    number: '02',
    label: 'Outer-Drop Wireframe',
    shortLabel: 'Wireframe',
    progress: 0.36,
    copy: 'We extract the outer drop silhouette into a hollow structural MDF & rib wireframe.',
  },
  {
    id: 'design',
    number: '03',
    label: 'Sharp Concept Design',
    shortLabel: 'Design',
    progress: 0.62,
    copy: 'Clad in natural woven jute and MDF with warm recessed LED halo and glass-front press.',
  },
  {
    id: 'reality',
    number: '04',
    label: 'Built Reality',
    shortLabel: 'Reality',
    progress: 0.96,
    copy: 'Brought to life as our real handcrafted teardrop pavilion pouring live Valencia juice.',
  },
] as const;

export const KioskShowcaseFold: React.FC<KioskShowcaseFoldProps> = ({ isDark }) => {
  const morphSectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: morphSectionRef,
    offset: ['start end', 'end start'],
  });

  const [scrollMorph, setScrollMorph] = useState(0.08);
  const [manualMorph, setManualMorph] = useState<number | null>(null);
  const [activeVenueId, setActiveVenueId] = useState<KioskVenue['id']>('malls');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const mapped = Math.max(0.04, Math.min(1, (v - 0.16) / 0.56));
      setScrollMorph(mapped);
    });
  }, [scrollYProgress]);

  const activeProgress = manualMorph !== null ? manualMorph : scrollMorph;
  const morphState = computeKioskMorphStage(activeProgress);
  const activeStageMeta = MORPH_STAGES[morphState.stageIndex] ?? MORPH_STAGES[0];
  const activeVenue =
    KIOSK_VENUES.find((v) => v.id === activeVenueId) ?? KIOSK_VENUES[0];

  return (
    <section
      id="kiosk"
      className="scroll-mt-24 relative py-24 sm:py-32 px-5 sm:px-8 mesh-gradient-kiosk transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* PART A: 4-Stage Kiosk Origin — Official Icon Logo -> Outer-Drop Wireframe -> Sharp Design -> Built Reality */}
        <div ref={morphSectionRef} className="mb-24">
          <div className="max-w-2xl mb-10">
            <p className="font-mono-tech text-xs text-[#F47B16] dark:text-[#FF861F] mb-3">
              05. The Architectural Kiosk
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.06] text-[#0D253F] dark:text-[#F8FAFC]">
              From Icon Drop to Built Reality.
            </h2>
            <p className="mt-3 text-base text-[#3B536E] dark:text-[#B8D0EB] leading-relaxed">
              Extracted directly from our teardrop icon, engineered into an MDF and woven-jute pavilion, and handcrafted into the real glowing kiosk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive 4-Stage Visual Evolution Frame */}
            <div className="lg:col-span-7 rounded-3xl border border-[#0D253F]/10 dark:border-white/12 bg-white dark:bg-[#0D2036] p-4 sm:p-5 relative overflow-hidden">
              <div className="flex items-center justify-between px-1.5 pb-3 text-xs font-mono-tech text-[#1E5AA8] dark:text-[#4D94FF]">
                <span>Teardrop Pavilion Evolution</span>
                <span className="text-[#F47B16] dark:text-[#FF861F] uppercase font-bold">
                  {activeStageMeta.number} / 04 · {activeStageMeta.shortLabel}
                </span>
              </div>

              <KioskEvolutionStage morphState={morphState} isDark={isDark} />

              {/* Compact step indicator & scroll-sync footer */}
              <div className="mt-3 pt-3 border-t border-[#0D253F]/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 px-1.5">
                <div className="flex items-center gap-2 text-xs font-mono-tech text-[#3B536E] dark:text-[#B8D0EB]">
                  {MORPH_STAGES.map((stage, idx) => {
                    const current = morphState.stageIndex === idx;
                    const passed = morphState.stageIndex > idx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setManualMorph(stage.progress)}
                        aria-label={`Jump to stage ${stage.number}: ${stage.label}`}
                        className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
                          current
                            ? 'text-[#F47B16] dark:text-[#FF861F] font-bold'
                            : passed
                              ? 'text-[#0D253F] dark:text-[#E2ECF7]'
                              : 'text-[#3B536E]/65 dark:text-[#B8D0EB]/55 hover:text-[#0D253F] dark:hover:text-white'
                        }`}
                      >
                        <span>{stage.shortLabel}</span>
                        {idx < MORPH_STAGES.length - 1 && (
                          <span aria-hidden="true" className="opacity-40 ml-1">
                            →
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {manualMorph !== null && (
                  <button
                    type="button"
                    onClick={() => setManualMorph(null)}
                    className="text-xs font-semibold text-[#1E5AA8] dark:text-[#4D94FF] hover:underline cursor-pointer"
                  >
                    Sync with Scroll
                  </button>
                )}
              </div>
            </div>

            {/* 4 Architectural Evolution Stage Controls */}
            <div className="lg:col-span-5 space-y-3">
              {MORPH_STAGES.map((stage) => {
                const isActive = morphState.stage === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setManualMorph(stage.progress)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B16] ${
                      isActive
                        ? 'liquid-glass-orange border-[#F47B16]/50'
                        : 'bg-white/75 dark:bg-[#0D2036]/75 border-[#0D253F]/8 dark:border-white/10 hover:border-[#F47B16]/40'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <span className="font-display font-bold text-lg text-[#0D253F] dark:text-[#F8FAFC]">
                        {stage.label}
                      </span>
                      <span className="font-mono-tech text-xs font-bold text-[#F47B16] dark:text-[#FF861F]">
                        {stage.number}
                      </span>
                    </div>
                    <p className="text-sm text-[#3B536E] dark:text-[#B8D0EB] leading-relaxed">
                      {stage.copy}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* PART B: Uncluttered Single-Frame Venue Switcher */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-tech text-xs text-[#1E5AA8] dark:text-[#4D94FF] mb-2">
                Single-Frame Architectural Context
              </p>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0D253F] dark:text-[#F8FAFC]">
                Fits Everywhere. Elevates Anywhere.
              </h3>
            </div>
            <p className="text-sm text-[#3B536E] dark:text-[#B8D0EB] max-w-md">
              Select a destination below to see how one sculptural woven-jute kiosk adapts seamlessly across indoor and open-air spaces.
            </p>
          </div>

          {/* Single Full-Bleed Architectural Frame (Exact 16:9 zero-crop layered crossfade across all 5 venues) */}
          <div
            data-testid="kiosk-venue-frame"
            className="relative rounded-3xl overflow-hidden border border-[#0D253F]/12 dark:border-white/14 bg-[#0D253F] aspect-[16/9] w-full shadow-2xl"
          >
            {KIOSK_VENUES.map((venue) => {
              const isCurrent = venue.id === activeVenue.id;
              return (
                <div
                  key={venue.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    isCurrent
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {!brokenImages[venue.id] ? (
                    <img
                      src={venue.imageUrl}
                      alt={venue.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [venue.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0D253F] to-[#1E5AA8] text-white p-8 text-center">
                      <MapPin className="w-10 h-10 text-[#FF861F] mb-3" />
                      <span className="font-display font-bold text-2xl">
                        Citraaha · {venue.label}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Measured bottom contrast scrim ensuring >= 4.5:1 text contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#071321]/92 via-[#071321]/30 to-transparent"
            />

            {/* Venue Architectural Spec Overlay */}
            <div className="absolute inset-x-0 bottom-0 z-30 p-6 sm:p-9 flex flex-col lg:flex-row lg:items-end justify-between gap-4 text-white">
              <div className="max-w-2xl">
                <div className="font-mono-tech text-xs text-[#FFD89B] mb-1.5">
                  {activeVenue.label}
                </div>
                <h4 className="font-display font-bold text-xl sm:text-3xl leading-tight mb-2">
                  {activeVenue.headline}
                </h4>
                <p className="text-xs sm:text-sm text-[#E2ECF7] leading-relaxed">
                  {activeVenue.specLine}
                </p>
              </div>

              <div className="flex items-center gap-5 shrink-0 font-mono-tech text-xs text-[#E2ECF7] pt-2 lg:pt-0 border-t lg:border-t-0 border-white/15">
                <div className="inline-flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-[#FF861F]" />
                  <span>{activeVenue.footprint}</span>
                </div>
                <div className="inline-flex items-center gap-1.5">
                  <PlugZap className="w-3.5 h-3.5 text-[#FF861F]" />
                  <span>{activeVenue.powerSpec}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Minimal Venue Selector Controls */}
          <div
            role="tablist"
            aria-label="Citraaha kiosk venue environments"
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
          >
            {KIOSK_VENUES.map((venue) => {
              const selected = venue.id === activeVenueId;
              return (
                <button
                  key={venue.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveVenueId(venue.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer glass-sheen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B16] ${
                    selected
                      ? 'bg-[#0D253F] dark:bg-[#FF861F] text-white shadow-md'
                      : 'liquid-glass text-[#0D253F] dark:text-[#B8D0EB] hover:border-[#F47B16]/50'
                  }`}
                >
                  {venue.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
