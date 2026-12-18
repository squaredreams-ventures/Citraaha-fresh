import React, { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

/**
 * Seamless periodic wave path (period 120px spanning x=[20..380])
 * so translating x from 0 -> -120 loops smoothly across the glass cavity [80..180].
 */
const OJ_WAVE_FILL = [
  'M 20 84',
  'Q 50 78 80 84 T 140 84',
  'Q 170 78 200 84 T 260 84',
  'Q 290 78 320 84 T 380 84',
  'L 380 218 L 20 218 Z',
].join(' ');

const OJ_WAVE_CREST = [
  'M 20 84',
  'Q 50 78 80 84 T 140 84',
  'Q 170 78 200 84 T 260 84',
  'Q 290 78 320 84 T 380 84',
].join(' ');

/**
 * LEFT ILLUSTRATION:
 * Open, card-free filled line-art crystal glass of fresh Valencia orange juice
 * with gentle moving juice waves, rising micro-bubbles, orange slice & fresh green leaf accent.
 */
export const FreshOrangeJuiceArt: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = usePrefersReducedMotion();
  const clipId = `cmp-oj-cavity-${uid}`;
  const gradId = `cmp-oj-fill-${uid}`;

  return (
    <svg
      viewBox="0 0 260 232"
      className="w-full max-w-[250px] h-[206px] sm:h-[222px] overflow-visible text-[#0D253F] dark:text-[#E2ECF7]"
      fill="none"
      role="img"
      aria-label="Animated filled line art of a fresh glass of cold-pressed Valencia orange juice with moving waves and citrus garnish"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 80 56 L 180 56 L 169 196 Q 130 206 91 196 Z" />
        </clipPath>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB042" stopOpacity="0.96" />
          <stop offset="35%" stopColor="#F47B16" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D96200" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Clean horizontal ground contact shadow */}
      <ellipse cx="130" cy="215" rx="56" ry="5.5" className="fill-[#15803D]/12 dark:fill-[#4ADE80]/14" />

      {/* Perched Fresh Valencia Slice on Right Glass Rim */}
      <g transform="translate(174 58) rotate(14)">
        <circle cx="0" cy="0" r="24" fill="#F47B16" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="0" cy="0" r="19" fill="#FF9E2C" fillOpacity="0.34" stroke="#F47B16" strokeWidth="1.4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={Math.cos(rad) * 3}
              y1={Math.sin(rad) * 3}
              x2={Math.cos(rad) * 18}
              y2={Math.sin(rad) * 18}
              stroke="#F47B16"
              strokeWidth="1.2"
            />
          );
        })}
      </g>

      {/* Fresh Botanical Green Leaf Accent (Instant "Fresh & Healthy" Cue) */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 88 52 C 74 34 54 32 45 45 C 58 55 75 57 88 52 Z"
          className="fill-[#16A34A]/22 dark:fill-[#4ADE80]/25 stroke-[#15803D] dark:stroke-[#4ADE80]"
          strokeWidth="1.7"
        />
        <path
          d="M 85 51 Q 67 46 53 45"
          className="stroke-[#15803D] dark:stroke-[#4ADE80]"
          strokeWidth="1.2"
        />
      </g>

      {/* Back rim of crystal glass */}
      <path d="M 75 54 A 55 8 0 0 1 185 54" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" />

      {/* Moving Filled Valencia Orange Juice inside Crystal Glass */}
      <g clipPath={`url(#${clipId})`}>
        {/* Back gentle wave */}
        <motion.path
          d={OJ_WAVE_FILL}
          fill="#E06500"
          fillOpacity="0.45"
          animate={reducedMotion ? undefined : { x: [-120, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
        />
        {/* Front luminous wave */}
        <motion.path
          d={OJ_WAVE_FILL}
          fill={`url(#${gradId})`}
          animate={reducedMotion ? undefined : { x: [0, -120] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
        />
        {/* Meniscus bright crest highlight */}
        <motion.path
          d={OJ_WAVE_CREST}
          stroke="#FFE8BE"
          strokeWidth="2"
          strokeLinecap="round"
          animate={reducedMotion ? undefined : { x: [0, -120] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
        />

        {/* Rising fresh citrus micro-bubbles */}
        {[
          { cx: 106, r: 2.3, delay: 0, dur: 2.7 },
          { cx: 124, r: 1.8, delay: 0.7, dur: 2.2 },
          { cx: 138, r: 2.8, delay: 0.3, dur: 2.5 },
          { cx: 152, r: 2.1, delay: 1.1, dur: 2.8 },
        ].map((b, i) => (
          <motion.circle
            key={i}
            cx={b.cx}
            cy={192}
            r={b.r}
            fill="#FFF5E1"
            fillOpacity="0.72"
            animate={
              reducedMotion
                ? { y: -48, opacity: 0.6 }
                : { y: [0, -96], opacity: [0, 0.85, 0] }
            }
            transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </g>

      {/* Crisp Crystal Glass Line Art Outline */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 75 54 L 88 206 Q 130 218 172 206 L 185 54" strokeWidth="2.1" />
        <path d="M 75 54 A 55 8 0 0 0 185 54" strokeWidth="2" />
        {/* Optical thick glass base line */}
        <path d="M 90 196 Q 130 206 170 196" strokeWidth="1.4" strokeOpacity="0.6" />
        {/* Vertical glass specular reflection */}
        <path d="M 88 74 L 97 186" stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.7" />
      </g>

      {/* Minimal Citraaha ":" colon mark */}
      <circle cx="130" cy="138" r="3" fill="#FFFFFF" fillOpacity="0.92" />
      <circle cx="130" cy="148" r="3" fill="#FFFFFF" fillOpacity="0.92" />

      {/* Fresh Green Positive Sparkles */}
      <g transform="translate(56 106)">
        <motion.path
          d="M-2 -2 L0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 Z"
          className="fill-[#15803D] dark:fill-[#4ADE80]"
          animate={reducedMotion ? { opacity: 0.8 } : { scale: [0.75, 1.15, 0.75], opacity: [0.45, 1, 0.45] }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>
      <g transform="translate(208 118)">
        <motion.path
          d="M-1.8 -1.8 L0 -6.5 L1.8 -1.8 L6.5 0 L1.8 1.8 L0 6.5 L-1.8 1.8 L-6.5 0 Z"
          className="fill-[#F47B16] dark:fill-[#FF861F]"
          animate={reducedMotion ? { opacity: 0.75 } : { scale: [0.8, 1.15, 0.8], opacity: [0.35, 0.95, 0.35] }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 2.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </g>
    </svg>
  );
};

/**
 * RIGHT ILLUSTRATION (Tab 1 — Carbonated Sodas):
 * Open, card-free filled line-art sealed commercial soda bottle with dark fizzy liquid,
 * continuously rising carbonation bubbles, crimped cap, and stacked sugar cubes at the base.
 */
export const PackagedSodaBottleArt: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = usePrefersReducedMotion();
  const clipId = `cmp-soda-cavity-${uid}`;
  const gradId = `cmp-soda-fill-${uid}`;

  return (
    <svg
      viewBox="0 0 260 232"
      className="w-full max-w-[250px] h-[206px] sm:h-[222px] overflow-visible text-[#0D253F] dark:text-[#E2ECF7]"
      fill="none"
      role="img"
      aria-label="Animated filled line art of a packaged carbonated soda bottle with dark fizzing liquid and stacked sugar cubes"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 116 64 L 144 64 L 146 80 C 160 90 164 102 164 118 L 164 198 C 164 206 158 210 150 210 L 110 210 C 102 210 96 206 96 198 L 96 118 C 96 102 100 90 114 80 Z" />
        </clipPath>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7C4A3A" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#4F2822" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#2E1614" stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Contact shadow */}
      <ellipse cx="130" cy="215" rx="58" ry="5.5" className="fill-[#C83A32]/12 dark:fill-[#F87171]/14" />

      {/* Dark Carbonated Liquid & Rising Fizz Clipped Inside Packaged Bottle */}
      <g clipPath={`url(#${clipId})`}>
        {/* Soda fill starting in upper neck */}
        <rect x="92" y="84" width="76" height="130" fill={`url(#${gradId})`} />
        {/* Foamy fizzy meniscus */}
        <ellipse cx="130" cy="85" rx="18" ry="3.2" fill="#D4A387" fillOpacity="0.7" />

        {/* Rising carbonation fizz bubbles */}
        {[
          { cx: 112, cy: 200, r: 2.2, dur: 1.5, delay: 0 },
          { cx: 124, cy: 204, r: 1.6, dur: 1.25, delay: 0.35 },
          { cx: 134, cy: 198, r: 2.5, dur: 1.7, delay: 0.15 },
          { cx: 146, cy: 202, r: 1.9, dur: 1.4, delay: 0.6 },
          { cx: 128, cy: 196, r: 2.1, dur: 1.35, delay: 0.9 },
          { cx: 140, cy: 206, r: 1.5, dur: 1.6, delay: 0.45 },
        ].map((b, i) => (
          <motion.circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            stroke="#F5D0B5"
            strokeWidth="1"
            fill="#F5D0B5"
            fillOpacity="0.35"
            animate={
              reducedMotion
                ? { y: -55, opacity: 0.55 }
                : { y: [0, -112], opacity: [0, 0.9, 0] }
            }
            transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </g>

      {/* Packaged Bottle Outer Architectural Line Art */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Crimped factory seal cap */}
        <rect
          x="114"
          y="28"
          width="32"
          height="13"
          rx="3"
          className="fill-[#C83A32]/22 dark:fill-[#F87171]/25 stroke-[#C83A32] dark:stroke-[#F87171]"
          strokeWidth="1.9"
        />
        <line x1="120" y1="30" x2="120" y2="39" className="stroke-[#C83A32] dark:stroke-[#F87171]" strokeWidth="1.1" />
        <line x1="127" y1="30" x2="127" y2="39" className="stroke-[#C83A32] dark:stroke-[#F87171]" strokeWidth="1.1" />
        <line x1="133" y1="30" x2="133" y2="39" className="stroke-[#C83A32] dark:stroke-[#F87171]" strokeWidth="1.1" />
        <line x1="140" y1="30" x2="140" y2="39" className="stroke-[#C83A32] dark:stroke-[#F87171]" strokeWidth="1.1" />

        {/* Bottle neck collar ring */}
        <path d="M 113 46 L 147 46" strokeWidth="1.6" />

        {/* Bottle silhouette */}
        <path
          d="M 116 41 L 116 68 C 116 76 112 80 106 86 C 98 94 94 104 94 118 L 94 198 C 94 206 100 212 109 212 L 151 212 C 160 212 166 206 166 198 L 166 118 C 166 104 162 94 154 86 C 148 80 144 76 144 68 L 144 41"
          strokeWidth="2.1"
        />

        {/* Plastic factory wrapper label band */}
        <rect
          x="94"
          y="124"
          width="72"
          height="42"
          className="fill-white/88 dark:fill-[#0D2036]/92"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <text
          x="130"
          y="142"
          textAnchor="middle"
          className="fill-[#C83A32] dark:fill-[#F87171]"
          fontSize="10"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          39g SUGAR
        </text>
        <text
          x="130"
          y="156"
          textAnchor="middle"
          className="fill-[#3B536E] dark:fill-[#B8D0EB]"
          fontSize="7.8"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          ARTIFICIAL FIZZ
        </text>

        {/* Subtle bottle glass reflection line */}
        <path d="M 103 106 L 103 120 M 103 172 L 103 198" stroke="#FFFFFF" strokeWidth="1.8" strokeOpacity="0.55" />
      </g>

      {/* Animated trapped pressure / hiss arcs near bottle cap */}
      <motion.g
        className="stroke-[#C83A32] dark:stroke-[#F87171]"
        strokeWidth="1.5"
        strokeLinecap="round"
        animate={reducedMotion ? { opacity: 0.65 } : { y: [0, -5, 0], opacity: [0.3, 0.95, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 98 34 L 90 28" />
        <path d="M 162 34 L 170 28" />
        <circle cx="84" cy="46" r="2.2" />
        <circle cx="176" cy="44" r="2.2" />
      </motion.g>

      {/* Stacked Refined Sugar Cubes beside Packaged Bottle */}
      <g
        transform="translate(174 176)"
        className="stroke-[#C83A32] dark:stroke-[#F87171] fill-[#C83A32]/14 dark:fill-[#F87171]/16"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <rect x="0" y="18" width="16" height="16" rx="2" />
        <rect x="18" y="18" width="16" height="16" rx="2" />
        <rect x="9" y="1" width="16" height="16" rx="2" />
      </g>
    </svg>
  );
};

/**
 * RIGHT ILLUSTRATION (Tab 2 — Packaged Ice Cream):
 * Open, card-free filled line-art packaged ice cream cone with cross-hatched wafer cone,
 * factory wrapper cuff, synthetic scoop fill, and slow animated melting drip.
 */
export const PackagedIceCreamConeArt: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <svg
      viewBox="0 0 260 232"
      className="w-full max-w-[250px] h-[206px] sm:h-[222px] overflow-visible text-[#0D253F] dark:text-[#E2ECF7]"
      fill="none"
      role="img"
      aria-label="Animated filled line art of a packaged ice cream cone with synthetic scoop and slow melting drip"
    >
      {/* Contact shadow */}
      <ellipse cx="130" cy="215" rx="48" ry="5" className="fill-[#C83A32]/12 dark:fill-[#F87171]/14" />

      {/* Top Secondary Scoop */}
      <path
        d="M 97 74 C 97 48 163 48 163 74 Z"
        fill="#D99BA3"
        fillOpacity="0.48"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Primary Heavy Synthetic Scoop with Melting Drip Edge */}
      <path
        d="M 84 102 C 84 68 176 68 176 102 C 176 112 167 115 162 111 C 157 107 153 116 146 116 C 139 116 136 108 128 109 C 120 110 116 119 109 117 C 102 115 100 107 94 111 C 88 114 84 109 84 102 Z"
        fill="#E0A59B"
        fillOpacity="0.58"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Artificial synthetic sprinkles */}
      <g className="stroke-[#C83A32] dark:stroke-[#F87171]" strokeWidth="1.8" strokeLinecap="round">
        <line x1="112" y1="64" x2="117" y2="61" />
        <line x1="138" y1="59" x2="144" y2="62" />
        <line x1="104" y1="88" x2="109" y2="84" />
        <line x1="132" y1="84" x2="138" y2="87" />
        <line x1="154" y1="90" x2="160" y2="86" />
      </g>

      {/* Slow Animated Melting Drip Falling from Scoop */}
      <motion.path
        d="M 159 113 C 159 113 154 122 154 126 C 154 129.5 156.5 132 159 132 C 161.5 132 164 129.5 164 126 C 164 122 159 113 159 113 Z"
        className="fill-[#C83A32]/55 dark:fill-[#F87171]/65 stroke-[#C83A32] dark:stroke-[#F87171]"
        strokeWidth="1.4"
        animate={
          reducedMotion
            ? { y: 8, opacity: 0.75 }
            : { y: [0, 36, 52], opacity: [0.95, 0.9, 0] }
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeIn' }}
      />

      {/* Wafer Cone Body with Cross-Hatch Line Art */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 94 112 L 166 112 L 130 212 Z"
          fill="#D6A97A"
          fillOpacity="0.28"
          strokeWidth="2.1"
        />
        {/* Waffle cross-hatch lines on upper exposed cone */}
        <path
          d="M 102 112 L 122 146 M 118 112 L 138 146 M 136 112 L 152 138 M 156 112 L 136 146 M 138 112 L 118 146 M 120 112 L 106 136"
          strokeWidth="1.15"
          strokeOpacity="0.5"
        />

        {/* Packaged Paper Cone Wrapper Sleeve */}
        <path
          d="M 106 146 L 154 146 L 130 212 Z"
          className="fill-white/88 dark:fill-[#0D2036]/92"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <text
          x="130"
          y="165"
          textAnchor="middle"
          className="fill-[#C83A32] dark:fill-[#F87171]"
          fontSize="7.6"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          PALM FAT
        </text>
        <text
          x="130"
          y="176"
          textAnchor="middle"
          className="fill-[#3B536E] dark:fill-[#B8D0EB]"
          fontSize="7"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          28g SUGAR
        </text>
      </g>

      {/* Coral-Red Additive Warning Crosses Floating Gently */}
      <motion.g
        className="stroke-[#C83A32] dark:stroke-[#F87171]"
        strokeWidth="1.7"
        strokeLinecap="round"
        animate={reducedMotion ? { opacity: 0.7 } : { y: [0, -5, 0], opacity: [0.4, 0.95, 0.4] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M 64 74 L 72 82 M 72 74 L 64 82" />
        <path d="M 188 76 L 196 84 M 196 76 L 188 84" />
      </motion.g>
    </svg>
  );
};
