import React, { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { computeJuiceSurfaceY } from '../utils/scrollytelling';

interface CrystalJuiceLineArtProps {
  fillPercent: number;
  streamOpacity: number;
}

const CAVITY_TOP_Y = 88;
const CAVITY_BOTTOM_Y = 236;

/**
 * Generates a mathematically seamless periodic wave path with period 160px
 * spanning x = [80..560], so translating x from 0 -> -160 loops seamlessly
 * across the crystal glass cavity [176..304].
 */
function buildWaveFillPath(amplitude: number): string {
  const a = amplitude;
  return [
    'M 80 0',
    `Q 120 ${-a} 160 0 T 240 0`,
    `Q 280 ${-a} 320 0 T 400 0`,
    `Q 440 ${-a} 480 0 T 560 0`,
    'L 560 240 L 80 240 Z',
  ].join(' ');
}

function buildWaveCrestPath(amplitude: number): string {
  const a = amplitude;
  return [
    'M 80 0',
    `Q 120 ${-a} 160 0 T 240 0`,
    `Q 280 ${-a} 320 0 T 400 0`,
    `Q 440 ${-a} 480 0 T 560 0`,
  ].join(' ');
}

const FRONT_WAVE_FILL = buildWaveFillPath(8.5);
const FRONT_WAVE_CREST = buildWaveCrestPath(8.5);
const BACK_WAVE_FILL = buildWaveFillPath(6.5);

const RISING_BUBBLES = [
  { cx: 204, r: 2.6, delay: 0.0, duration: 2.8, driftX: 4 },
  { cx: 222, r: 1.9, delay: 0.65, duration: 2.3, driftX: -3 },
  { cx: 238, r: 3.1, delay: 0.25, duration: 2.6, driftX: 2 },
  { cx: 254, r: 2.2, delay: 1.1, duration: 2.5, driftX: -4 },
  { cx: 270, r: 2.7, delay: 0.45, duration: 3.0, driftX: 3 },
  { cx: 230, r: 1.7, delay: 1.45, duration: 2.1, driftX: 3 },
  { cx: 262, r: 1.8, delay: 0.9, duration: 2.4, driftX: -2 },
];

export const CrystalJuiceLineArt: React.FC<CrystalJuiceLineArtProps> = ({
  fillPercent,
  streamOpacity,
}) => {
  const uid = useId().replace(/:/g, '');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const surfaceY = computeJuiceSurfaceY(fillPercent, CAVITY_TOP_Y, CAVITY_BOTTOM_Y);
  const effectiveStreamOpacity = Math.max(0.45, streamOpacity);
  const clipId = `crystal-cavity-${uid}`;
  const juiceGradId = `valencia-juice-grad-${uid}`;
  const backGradId = `valencia-back-grad-${uid}`;
  const streamGradId = `valencia-stream-grad-${uid}`;
  const glowId = `valencia-halo-${uid}`;

  return (
    <div
      data-testid="purity-juice-line-art"
      data-fill-percent={fillPercent}
      className="relative z-10 w-full h-full flex items-center justify-center bg-transparent text-[#0D253F] dark:text-[#E2ECF7] select-none"
    >
      <svg
        viewBox="0 0 480 360"
        className="w-full h-full"
        fill="none"
        role="img"
        aria-label={`Architectural SVG line art of a crystal glass with moving Valencia orange juice at ${fillPercent}% pure fill beside freshly halved Valencia oranges`}
      >
        <defs>
          {/* Inner cavity of the tapered crystal glass so moving orange juice never spills outside */}
          <clipPath id={clipId}>
            <path d="M 176 66 L 304 66 L 290 248 Q 240 260 190 248 Z" />
          </clipPath>

          {/* Front luminous cold-pressed Valencia gradient */}
          <linearGradient id={juiceGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFA93A" stopOpacity="0.96" />
            <stop offset="32%" stopColor="#F47B16" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#D96200" stopOpacity="0.98" />
          </linearGradient>

          {/* Deeper back wave gradient for 3D liquid parallax */}
          <linearGradient id={backGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF861F" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#B84B00" stopOpacity="0.68" />
          </linearGradient>

          {/* Luminous downward pouring ribbon gradient */}
          <linearGradient id={streamGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD89B" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#FF861F" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F47B16" stopOpacity="1" />
          </linearGradient>

          {/* Soft ambient citrus aura behind the glass */}
          <radialGradient id={glowId} cx="50%" cy="52%" r="44%">
            <stop offset="0%" stopColor="#F47B16" stopOpacity="0.18" />
            <stop offset="65%" stopColor="#1E5AA8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F47B16" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Ambient Halo & Architectural Blueprint Hairlines */}
        <circle cx="240" cy="176" r="150" fill={`url(#${glowId})`} />

        <g
          className="stroke-[#1E5AA8]/20 dark:stroke-[#4D94FF]/22"
          strokeWidth="1"
          strokeDasharray="4 5"
        >
          <circle cx="240" cy="170" r="118" />
          <line x1="62" y1="274" x2="418" y2="274" strokeDasharray="none" strokeOpacity="0.32" />
        </g>

        {/* Technical Volume Scale Bracket (Right Side) */}
        <g
          className="stroke-[#1E5AA8]/55 dark:stroke-[#4D94FF]/65 fill-[#1E5AA8] dark:fill-[#4D94FF]"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          fontWeight="700"
        >
          <line x1="330" y1="92" x2="330" y2="250" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="324" y1="92" x2="336" y2="92" strokeWidth="1.2" />
          <line x1="326" y1="145" x2="334" y2="145" strokeWidth="1" />
          <line x1="326" y1="198" x2="334" y2="198" strokeWidth="1" />
          <line x1="324" y1="250" x2="336" y2="250" strokeWidth="1.2" />
          <text x="342" y="95" stroke="none">
            300 ML
          </text>
          <text x="342" y="148" stroke="none" opacity="0.72">
            200 ML
          </text>
          <text x="342" y="201" stroke="none" opacity="0.72">
            100 ML
          </text>
          <text x="342" y="253" stroke="none" opacity="0.55">
            BASE
          </text>
        </g>

        {/* Technical Purity Callout Tag (Top Left) */}
        <g
          className="stroke-[#1E5AA8]/45 dark:stroke-[#4D94FF]/55 fill-[#1E5AA8] dark:fill-[#4D94FF]"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          fontWeight="700"
        >
          <path d="M 102 82 L 154 82 L 166 94" strokeWidth="1.1" fill="none" />
          <circle cx="166" cy="94" r="2.2" stroke="none" />
          <text x="64" y="76" stroke="none">
            100% VALENCIA
          </text>
          <text x="64" y="92" stroke="none" opacity="0.65">
            COLD-PRESSED
          </text>
        </g>

        {/* Subtle Elliptical Contact Shadow under Glass & Oranges */}
        <ellipse
          cx="240"
          cy="275"
          rx="62"
          ry="7"
          className="fill-[#0D253F]/8 dark:fill-black/35"
        />
        <ellipse
          cx="120"
          cy="274"
          rx="36"
          ry="5.5"
          className="fill-[#0D253F]/7 dark:fill-black/30"
        />
        <ellipse
          cx="364"
          cy="274"
          rx="32"
          ry="5"
          className="fill-[#0D253F]/7 dark:fill-black/30"
        />

        {/* Back Rim of Crystal Glass (behind pouring stream) */}
        <path
          d="M 170 62 A 70 10 0 0 1 310 62"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeOpacity="0.45"
        />

        {/* Animated Pouring Valencia Juice Stream entering the glass from above */}
        <g style={{ opacity: effectiveStreamOpacity, transition: 'opacity 300ms ease' }}>
          {/* Continuous translucent liquid column */}
          <path
            d={`M 236 8 Q 238 42 238 ${surfaceY + 6} L 242 ${surfaceY + 6} Q 242 42 244 8 Z`}
            fill={`url(#${streamGradId})`}
          />
          {/* Flowing bright velocity highlights along the pour */}
          <motion.line
            x1="240"
            y1="10"
            x2="240"
            y2={Math.max(40, surfaceY + 4)}
            stroke="#FFF2D6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 14"
            animate={reducedMotion ? undefined : { strokeDashoffset: [0, -48] }}
            transition={{ duration: 0.72, repeat: Infinity, ease: 'linear' }}
          />
        </g>

        {/* MOVING ORANGE JUICE CLIPPED CLEANLY INSIDE CRYSTAL GLASS CAVITY */}
        <g clipPath={`url(#${clipId})`}>
          {/* Smooth vertical fill-level group responding to squeeze stage */}
          <motion.g
            animate={{ y: surfaceY }}
            transition={{ type: 'spring', stiffness: 75, damping: 18 }}
          >
            {/* Back counter-moving wave layer (depth parallax) */}
            <motion.path
              d={BACK_WAVE_FILL}
              fill={`url(#${backGradId})`}
              animate={reducedMotion ? undefined : { x: [-160, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'linear' }}
            />

            {/* Front luminous moving Valencia wave layer */}
            <motion.path
              d={FRONT_WAVE_FILL}
              fill={`url(#${juiceGradId})`}
              animate={reducedMotion ? undefined : { x: [0, -160] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
            />

            {/* Crisp glowing meniscus crest line riding the moving front wave */}
            <motion.path
              d={FRONT_WAVE_CREST}
              stroke="#FFE4B5"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              animate={reducedMotion ? undefined : { x: [0, -160] }}
              transition={{ duration: 3.1, repeat: Infinity, ease: 'linear' }}
            />

            {/* Expanding elliptical impact ripples where pouring stream hits moving surface */}
            <motion.ellipse
              cx="240"
              cy="1"
              rx="10"
              ry="3"
              stroke="#FFF4DC"
              strokeWidth="1.4"
              animate={
                reducedMotion
                  ? { opacity: 0.6 }
                  : {
                      rx: [6, 30, 44],
                      ry: [2, 5.5, 7],
                      opacity: [0.9, 0.45, 0],
                    }
              }
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.ellipse
              cx="240"
              cy="1"
              rx="10"
              ry="3"
              stroke="#FFD89B"
              strokeWidth="1.1"
              animate={
                reducedMotion
                  ? { opacity: 0.35 }
                  : {
                      rx: [6, 26, 40],
                      ry: [2, 5, 6.5],
                      opacity: [0.85, 0.35, 0],
                    }
              }
              transition={{ duration: 1.5, delay: 0.75, repeat: Infinity, ease: 'easeOut' }}
            />

            {/* Energetic splash micro-droplets jumping off the pouring impact */}
            {[
              { cx: 228, dx: -14, dy: -16, delay: 0 },
              { cx: 252, dx: 15, dy: -18, delay: 0.35 },
              { cx: 244, dx: 8, dy: -13, delay: 0.85 },
            ].map((drop, i) => (
              <motion.circle
                key={i}
                cx={drop.cx}
                cy="-2"
                r="2.4"
                fill="#FF9E2C"
                stroke="#FFF4DC"
                strokeWidth="0.7"
                animate={
                  reducedMotion
                    ? { opacity: 0.7 }
                    : {
                        x: [0, drop.dx * 0.6, drop.dx],
                        y: [0, drop.dy, 2],
                        opacity: [0, 1, 0],
                      }
                }
                transition={{
                  duration: 1.25,
                  delay: drop.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            ))}
          </motion.g>

          {/* Rising citrus effervescent micro-bubbles inside the liquid column */}
          {RISING_BUBBLES.map((b, idx) => (
            <motion.circle
              key={idx}
              cx={b.cx}
              cy={246}
              r={b.r}
              fill="#FFF6E5"
              fillOpacity="0.6"
              stroke="#FFD89B"
              strokeWidth="0.8"
              animate={
                reducedMotion
                  ? { y: -(246 - surfaceY) * 0.45, opacity: 0.55 }
                  : {
                      y: [0, -Math.max(24, 240 - surfaceY)],
                      x: [0, b.driftX, -b.driftX * 0.6],
                      opacity: [0, 0.85, 0],
                    }
              }
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </g>

        {/* ARCHITECTURAL LINE-ART CRYSTAL GLASS SHELL (Front Overlay) */}
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {/* Outer tapered glass silhouette */}
          <path
            d="M 170 62 L 186 266 Q 240 282 294 266 L 310 62"
            strokeWidth="2.1"
          />
          {/* Front elliptical top glass rim */}
          <path
            d="M 170 62 A 70 10 0 0 0 310 62"
            strokeWidth="2"
          />
          {/* Inner thick optical crystal bottom line */}
          <path
            d="M 189 249 Q 240 262 291 249"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          {/* Subtle inner bottom optical refraction arc */}
          <path
            d="M 196 258 Q 240 269 284 258"
            className="stroke-[#1E5AA8]/40 dark:stroke-[#4D94FF]/45"
            strokeWidth="1.1"
          />

          {/* Crisp vertical glass specular highlights */}
          <path
            d="M 184 82 L 196 236"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeOpacity="0.7"
          />
          <path
            d="M 192 86 L 196 138"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeOpacity="0.5"
          />
          <path
            d="M 294 84 L 284 234"
            className="stroke-[#1E5AA8]/35 dark:stroke-[#4D94FF]/45"
            strokeWidth="1.5"
          />
        </g>

        {/* Minimalist Etched Citraaha ":" Colon Mark on Front Crystal Wall */}
        <g opacity="0.88">
          <circle cx="240" cy="176" r="3.4" fill="#FFFFFF" />
          <circle cx="240" cy="188" r="3.4" fill="#FFFFFF" />
        </g>

        {/* LEFT FOREGROUND: Architectural Line-Art Freshly Halved Valencia Orange */}
        <g
          transform="translate(118 232)"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Outer rind */}
          <circle
            cx="0"
            cy="0"
            r="40"
            className="fill-white/60 dark:fill-[#0D2036]/65"
            strokeWidth="2"
          />
          {/* Citrus peel halo tint */}
          <circle
            cx="0"
            cy="0"
            r="35"
            fill="#F47B16"
            fillOpacity="0.14"
            stroke="#F47B16"
            strokeWidth="1.6"
          />
          {/* Crisp pith ring */}
          <circle cx="0" cy="0" r="30.5" stroke="currentColor" strokeWidth="1.15" strokeOpacity="0.55" />
          {/* 8 clean architectural citrus wedge segments */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = Math.cos(rad) * 5;
            const y1 = Math.sin(rad) * 5;
            const x2 = Math.cos(rad) * 29;
            const y2 = Math.sin(rad) * 29;
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#F47B16"
                strokeWidth="1.35"
                strokeOpacity="0.85"
              />
            );
          })}
          {/* Center pith star */}
          <circle cx="0" cy="0" r="4.8" className="fill-white/75 dark:fill-[#0D2036]/80" stroke="#F47B16" strokeWidth="1.3" />
        </g>

        {/* RIGHT FOREGROUND: Architectural Line-Art Whole Valencia Orange with Botanical Leaf */}
        <g
          transform="translate(364 236)"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle
            cx="0"
            cy="0"
            r="35"
            className="fill-white/60 dark:fill-[#0D2036]/65"
            strokeWidth="2"
          />
          <circle
            cx="0"
            cy="0"
            r="32"
            fill="#F47B16"
            fillOpacity="0.14"
            stroke="none"
          />
          {/* Subtle architectural curvature meridian */}
          <path
            d="M -18 -24 C -4 -10 -4 14 -16 26"
            stroke="#F47B16"
            strokeWidth="1.3"
            strokeOpacity="0.6"
          />
          {/* Delicate citrus dimple pores */}
          <circle cx="12" cy="-10" r="1.2" fill="#F47B16" stroke="none" />
          <circle cx="17" cy="-2" r="1.2" fill="#F47B16" stroke="none" />
          <circle cx="10" cy="8" r="1.2" fill="#F47B16" stroke="none" />
          {/* Stem & botanical leaf */}
          <path d="M 0 -35 L 0 -43" strokeWidth="1.8" />
          <path
            d="M 1 -41 C 10 -50 22 -49 27 -40 C 19 -34 9 -34 1 -41 Z"
            fill="#F47B16"
            fillOpacity="0.16"
            stroke="#F47B16"
            strokeWidth="1.6"
          />
          <path d="M 4 -41 Q 14 -43 22 -41" stroke="#F47B16" strokeWidth="1" strokeOpacity="0.7" />
        </g>

        {/* 4-Point Sparkle Accent Highlighting Freshness */}
        <g transform="translate(154 128)">
          <motion.path
            d="M-2.5 -2.5 L0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 Z"
            fill="#F47B16"
            animate={
              reducedMotion
                ? { opacity: 0.75 }
                : { scale: [0.75, 1.18, 0.75], opacity: [0.35, 1, 0.35] }
            }
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>
      </svg>
    </div>
  );
};
