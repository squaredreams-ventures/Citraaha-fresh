import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HARVEST_ORIGINS, HYDERABAD_HUB } from '../data/citraahaData';
import { getActiveHarvestHemisphere } from '../utils/scrollytelling';
import { RitualFlowSection } from './RitualFlowSection';

type HarvestFilter = 'both' | 'egypt' | 'south-africa';

export const GlobalHarvestFold: React.FC = () => {
  const currentMonth = new Date().getMonth();
  const activeSeasonOrigin = getActiveHarvestHemisphere(currentMonth);
  const [harvestFocus, setHarvestFocus] = useState<HarvestFilter>('both');

  const showEgypt = harvestFocus === 'both' || harvestFocus === 'egypt';
  const showSouthAfrica = harvestFocus === 'both' || harvestFocus === 'south-africa';

  return (
    <div id="origin" className="scroll-mt-24">
      {/* PART A: Deep Cobalt Architectural World Map — Journey of the Two Dots */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 mesh-gradient-cobalt text-white overflow-hidden transition-colors duration-300">
        {/* Soft ambient refraction orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#FF861F]/12 blur-3xl animate-drift-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#4D94FF]/14 blur-3xl animate-drift-slow"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-tech text-xs text-[#FF861F] tracking-wide mb-3">
                01. The Journey of the Two Dots · 365-Day Peak Harvest
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] text-white max-w-2xl">
                Two Hemispheres. One Unbroken Valencia Season.
              </h2>
            </div>

            {/* Interactive Hemisphere Switcher */}
            <div
              role="tablist"
              aria-label="Harvest hemisphere filter"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/8 border border-white/14 self-start lg:self-auto"
            >
              {(
                [
                  { id: 'both', label: '365-Day Cycle' },
                  { id: 'egypt', label: 'Egypt · Win–Spr' },
                  { id: 'south-africa', label: 'South Africa · Sum–Aut' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={harvestFocus === tab.id}
                  onClick={() => setHarvestFocus(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF861F] ${
                    harvestFocus === tab.id
                      ? 'bg-[#FF861F] text-white shadow-sm'
                      : 'text-[#B8D0EB] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Focal Visual: Architectural World Map + Editorial Overlay */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Minimalist Architectural SVG World Map */}
            <div className="lg:col-span-7 relative rounded-3xl border border-white/12 bg-[#091B30]/90 p-5 sm:p-7 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono-tech text-[#B8D0EB]/80 mb-3">
                <span>Geodesic Cold-Chain Corridor</span>
                <span>4.0°C Continuous Transit</span>
              </div>

              <svg
                viewBox="360 110 460 360"
                className="w-full h-auto max-h-[380px]"
                role="img"
                aria-label="Minimalist architectural map tracing Valencia orange harvest routes from Egypt and South Africa to Hyderabad, India"
              >
                <defs>
                  <linearGradient id="arcEgypt" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF861F" />
                    <stop offset="100%" stopColor="#FFD89B" />
                  </linearGradient>
                  <linearGradient id="arcSouthAfrica" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F47B16" />
                    <stop offset="100%" stopColor="#FFD89B" />
                  </linearGradient>
                  <filter id="orangeGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Architectural Latitude / Longitude Grid */}
                {[150, 210, 270, 330, 390, 440].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="360"
                    y1={y}
                    x2="820"
                    y2={y}
                    stroke="#4D94FF"
                    strokeOpacity="0.14"
                    strokeWidth="0.8"
                    strokeDasharray="3 5"
                  />
                ))}
                {[420, 500, 580, 660, 740].map((x) => (
                  <line
                    key={`lng-${x}`}
                    x1={x}
                    y1="110"
                    x2={x}
                    y2="470"
                    stroke="#4D94FF"
                    strokeOpacity="0.14"
                    strokeWidth="0.8"
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Equator highlight line */}
                <line
                  x1="360"
                  y1="308"
                  x2="820"
                  y2="308"
                  stroke="#4D94FF"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <text
                  x="372"
                  y="303"
                  fill="#4D94FF"
                  fillOpacity="0.55"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  EQUATOR 0°
                </text>

                {/* Minimalist Geometric Continental Silhouettes */}
                {/* Europe */}
                <path
                  d="M448 138 L478 130 L520 132 L548 148 L560 172 L532 186 L502 184 L484 192 L456 188 L442 164 Z"
                  fill="#133256"
                  stroke="#4D94FF"
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />
                {/* Africa */}
                <path
                  d="M446 202 L494 196 L538 206 L562 218 L576 254 L594 282 L582 324 L568 370 L548 412 L522 418 L506 392 L496 346 L484 304 L452 288 L434 252 Z"
                  fill="#153860"
                  stroke="#4D94FF"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Arabian Peninsula & Middle East */}
                <path
                  d="M568 206 L608 198 L636 226 L628 262 L598 272 L574 244 Z"
                  fill="#133256"
                  stroke="#4D94FF"
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />
                {/* India & South Asia */}
                <path
                  d="M642 186 L706 180 L748 208 L740 250 L718 286 L696 318 L678 292 L666 254 L646 226 Z"
                  fill="#183F6B"
                  stroke="#4D94FF"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
                {/* Southeast Asia silhouette */}
                <path
                  d="M750 218 L792 232 L804 274 L778 296 L754 272 Z"
                  fill="#133256"
                  stroke="#4D94FF"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />

                {/* Geodesic Arc 1: Egypt -> Hyderabad */}
                <motion.path
                  d={`M ${HARVEST_ORIGINS[0].mapX} ${HARVEST_ORIGINS[0].mapY} Q 625 162 ${HYDERABAD_HUB.mapX} ${HYDERABAD_HUB.mapY}`}
                  fill="none"
                  stroke="url(#arcEgypt)"
                  strokeWidth={showEgypt ? 2.8 : 1.2}
                  strokeLinecap="round"
                  strokeOpacity={showEgypt ? 0.95 : 0.2}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Geodesic Arc 2: South Africa -> Hyderabad */}
                <motion.path
                  d={`M ${HARVEST_ORIGINS[1].mapX} ${HARVEST_ORIGINS[1].mapY} Q 662 396 ${HYDERABAD_HUB.mapX} ${HYDERABAD_HUB.mapY}`}
                  fill="none"
                  stroke="url(#arcSouthAfrica)"
                  strokeWidth={showSouthAfrica ? 2.8 : 1.2}
                  strokeLinecap="round"
                  strokeOpacity={showSouthAfrica ? 0.95 : 0.2}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Pin 1: Egypt (Top Dot from Hero) */}
                <g
                  opacity={showEgypt ? 1 : 0.3}
                  className="transition-opacity duration-300"
                >
                  <circle
                    cx={HARVEST_ORIGINS[0].mapX}
                    cy={HARVEST_ORIGINS[0].mapY}
                    r="15"
                    fill="#FF861F"
                    fillOpacity="0.18"
                  />
                  <circle
                    cx={HARVEST_ORIGINS[0].mapX}
                    cy={HARVEST_ORIGINS[0].mapY}
                    r="6.5"
                    fill="#FF861F"
                    filter="url(#orangeGlow)"
                  />
                  <text
                    x={HARVEST_ORIGINS[0].mapX - 46}
                    y={HARVEST_ORIGINS[0].mapY - 14}
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    EGYPT
                  </text>
                  <text
                    x={HARVEST_ORIGINS[0].mapX - 46}
                    y={HARVEST_ORIGINS[0].mapY - 2}
                    fill="#B8D0EB"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    NOV – APR
                  </text>
                </g>

                {/* Pin 2: South Africa (Bottom Dot from Hero) */}
                <g
                  opacity={showSouthAfrica ? 1 : 0.3}
                  className="transition-opacity duration-300"
                >
                  <circle
                    cx={HARVEST_ORIGINS[1].mapX}
                    cy={HARVEST_ORIGINS[1].mapY}
                    r="15"
                    fill="#FF861F"
                    fillOpacity="0.18"
                  />
                  <circle
                    cx={HARVEST_ORIGINS[1].mapX}
                    cy={HARVEST_ORIGINS[1].mapY}
                    r="6.5"
                    fill="#FF861F"
                    filter="url(#orangeGlow)"
                  />
                  <text
                    x={HARVEST_ORIGINS[1].mapX - 18}
                    y={HARVEST_ORIGINS[1].mapY + 26}
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    SOUTH AFRICA
                  </text>
                  <text
                    x={HARVEST_ORIGINS[1].mapX - 18}
                    y={HARVEST_ORIGINS[1].mapY + 38}
                    fill="#B8D0EB"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    MAY – OCT
                  </text>
                </g>

                {/* Destination Pin: Hyderabad, India */}
                <g>
                  <circle
                    cx={HYDERABAD_HUB.mapX}
                    cy={HYDERABAD_HUB.mapY}
                    r="18"
                    fill="#FFD89B"
                    fillOpacity="0.18"
                    stroke="#FF861F"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={HYDERABAD_HUB.mapX}
                    cy={HYDERABAD_HUB.mapY}
                    r="6"
                    fill="#FFFFFF"
                    stroke="#FF861F"
                    strokeWidth="2.5"
                  />
                  <text
                    x={HYDERABAD_HUB.mapX + 14}
                    y={HYDERABAD_HUB.mapY - 4}
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Bricolage Grotesque, sans-serif"
                  >
                    HYDERABAD
                  </text>
                  <text
                    x={HYDERABAD_HUB.mapX + 14}
                    y={HYDERABAD_HUB.mapY + 9}
                    fill="#FFD89B"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    17.38° N · 78.48° E
                  </text>
                </g>
              </svg>

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8D0EB]">
                <span>
                  Current orchard harvest:{' '}
                  <strong className="text-white">
                    {activeSeasonOrigin === 'egypt'
                      ? 'Egypt (Winter–Spring Valencia)'
                      : 'South Africa (Summer–Autumn Valencia)'}
                  </strong>
                </span>
                <span className="font-mono-tech text-[#FFD89B]">
                  0 Days Off-Season
                </span>
              </div>
            </div>

            {/* Editorial Copy Cards: 365-Day Peak Harvest Promise */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="rounded-3xl p-6 sm:p-7 bg-white/7 border border-white/14 backdrop-blur-xl">
                <p className="font-mono-tech text-xs text-[#FFD89B] mb-2">
                  The 365-Day Peak Harvest Promise
                </p>
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  Sweetness dictated by the sun, never by syrups.
                </h3>
                <p className="text-sm sm:text-base text-[#B8D0EB] leading-relaxed">
                  Local citrus swings sour off-season. By alternating between Egypt’s Nile Delta and South Africa’s counter-season groves, every Citraaha cup pours at peak natural Brix sweetness year-round.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {HARVEST_ORIGINS.map((origin) => {
                  const dimmed =
                    harvestFocus !== 'both' && harvestFocus !== origin.id;
                  return (
                    <div
                      key={origin.id}
                      className={`rounded-2xl p-5 border transition-all duration-300 ${
                        dimmed
                          ? 'bg-white/3 border-white/8 opacity-45'
                          : 'bg-white/8 border-[#FF861F]/40'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <h4 className="font-display font-bold text-lg text-white">
                          {origin.country}{' '}
                          <span className="text-sm font-medium text-[#B8D0EB]">
                            · {origin.region}
                          </span>
                        </h4>
                        <span className="font-mono-tech text-xs text-[#FF861F] whitespace-nowrap">
                          {origin.months}
                        </span>
                      </div>
                      <p className="text-sm text-[#B8D0EB] leading-relaxed mb-2.5">
                        {origin.summary}
                      </p>
                      <div className="flex items-center gap-3 text-xs font-mono-tech text-[#B8D0EB]/80">
                        <span>{origin.brixRange}</span>
                        <span aria-hidden="true">·</span>
                        <span>{origin.coordinates}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART B: Full-Width Progressive 5-Stage Architectural Line-Art Ritual */}
      <RitualFlowSection />
    </div>
  );
};
