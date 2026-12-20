import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type MascotMood =
  | 'waving'
  | 'curious'
  | 'ecstatic'
  | 'happy'
  | 'okay'
  | 'unsure'
  | 'sleepy'
  | 'gift'
  | 'victory';

interface OrangeMascotProps {
  mood: MascotMood;
  size?: number;
  className?: string;
}

/**
 * Cute, expressive Citraaha smiling Valencia orange mascot (inline SVG)
 * with green leaf sprout, rosy cheeks, glossy highlight, and live reactive expressions.
 */
export const OrangeMascot: React.FC<OrangeMascotProps> = ({
  mood,
  size = 112,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const reduced = useReducedMotion();
  const bodyGradId = `cit-orange-${uid}`;
  const shineGradId = `cit-shine-${uid}`;

  const bodyAnimate = reduced
    ? undefined
    : mood === 'victory'
      ? { y: [0, -10, 0, -6, 0], rotate: [0, -3, 3, -2, 0] }
      : mood === 'waving' || mood === 'ecstatic'
        ? { y: [0, -5, 0] }
        : mood === 'gift'
          ? { scale: [1, 1.04, 1] }
          : { y: [0, -2.5, 0] };

  const bodyTransition =
    mood === 'victory'
      ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={bodyAnimate}
      transition={bodyTransition}
    >
      <defs>
        <radialGradient id={bodyGradId} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFC847" />
          <stop offset="48%" stopColor="#FF8A00" />
          <stop offset="100%" stopColor="#E65D00" />
        </radialGradient>
        <linearGradient id={shineGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Radiant sunburst rays behind mascot on Victory or Ecstatic */}
      {(mood === 'victory' || mood === 'ecstatic') && (
        <g stroke="#FFB020" strokeWidth="3.2" strokeLinecap="round" opacity="0.85">
          <line x1="70" y1="6" x2="70" y2="15" />
          <line x1="26" y1="24" x2="33" y2="31" />
          <line x1="114" y1="24" x2="107" y2="31" />
          <line x1="10" y1="68" x2="19" y2="68" />
          <line x1="121" y1="68" x2="130" y2="68" />
        </g>
      )}

      {/* Ground soft shadow */}
      <ellipse cx="70" cy="126" rx="34" ry="7" fill="#231F1A" fillOpacity="0.1" />

      {/* Cute little waving / cheering arms anchored cleanly behind body */}
      {(mood === 'waving' || mood === 'victory' || mood === 'ecstatic') && (
        <>
          <motion.path
            d="M32 79C20 75 16 63 22 55"
            stroke="#E65D00"
            strokeWidth="7.5"
            strokeLinecap="round"
            animate={
              reduced
                ? undefined
                : { rotate: mood === 'victory' ? [0, -12, 6, 0] : [0, -9, 0] }
            }
            transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '32px 79px', transformBox: 'view-box' }}
          />
          <motion.path
            d="M108 79C120 73 124 58 117 49"
            stroke="#E65D00"
            strokeWidth="7.5"
            strokeLinecap="round"
            animate={
              reduced
                ? undefined
                : { rotate: [0, 12, -6, 10, 0] }
            }
            transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '108px 79px', transformBox: 'view-box' }}
          />
        </>
      )}

      {/* Victory Crown on Finale */}
      {mood === 'victory' && (
        <g transform="translate(46, 8)">
          <path
            d="M4 24L8 7L19 16L24 3L29 16L40 7L44 24H4Z"
            fill="#FFB020"
            stroke="#E65D00"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="3" r="3" fill="#FF7A00" />
          <circle cx="8" cy="7" r="2.5" fill="#FF7A00" />
          <circle cx="40" cy="7" r="2.5" fill="#FF7A00" />
        </g>
      )}

      {/* Stem & Fresh Green Leaf Sprout */}
      <path
        d="M70 36C70 28 72 22 76 18"
        stroke="#5E3A1A"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M72 30C78 16 96 14 102 24C93 35 79 37 72 30Z"
        fill="#2E9B4B"
        stroke="#1E7435"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M75 28C83 25 90 24 96 24"
        stroke="#7AE595"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M68 31C61 20 48 20 44 28C51 35 62 36 68 31Z"
        fill="#44B863"
        stroke="#1E7435"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Plump Juicy Valencia Orange Body */}
      <circle
        cx="70"
        cy="78"
        r="45"
        fill={`url(#${bodyGradId})`}
        stroke="#D85B00"
        strokeWidth="2.8"
      />

      {/* Glossy sunlight highlight */}
      <ellipse
        cx="51"
        cy="54"
        rx="13"
        ry="7"
        transform="rotate(-28 51 54)"
        fill={`url(#${shineGradId})`}
      />
      <circle cx="40" cy="64" r="3" fill="#FFFFFF" fillOpacity="0.65" />

      {/* Subtle citrus peel dimples */}
      <circle cx="98" cy="62" r="1.8" fill="#D85B00" fillOpacity="0.28" />
      <circle cx="104" cy="71" r="1.4" fill="#D85B00" fillOpacity="0.24" />
      <circle cx="95" cy="96" r="1.6" fill="#D85B00" fillOpacity="0.24" />

      {/* Rosy Cheeks */}
      <ellipse
        cx="44"
        cy="86"
        rx="7.5"
        ry="4.5"
        fill="#FF4D5A"
        fillOpacity={mood === 'ecstatic' || mood === 'victory' ? 0.45 : 0.3}
      />
      <ellipse
        cx="96"
        cy="86"
        rx="7.5"
        ry="4.5"
        fill="#FF4D5A"
        fillOpacity={mood === 'ecstatic' || mood === 'victory' ? 0.45 : 0.3}
      />

      {/* Reactive Eyes & Mouth by Mood */}
      {mood === 'ecstatic' || mood === 'victory' ? (
        <>
          {/* Starry ecstatic eyes */}
          <path
            d="M52 67L54.4 72.6L60 75L54.4 77.4L52 83L49.6 77.4L44 75L49.6 72.6L52 67Z"
            fill="#231F1A"
          />
          <path
            d="M88 67L90.4 72.6L96 75L90.4 77.4L88 83L85.6 77.4L80 75L85.6 72.6L88 67Z"
            fill="#231F1A"
          />
          <circle cx="52" cy="75" r="2" fill="#FFFBF2" />
          <circle cx="88" cy="75" r="2" fill="#FFFBF2" />
          {/* Big open joyful laugh */}
          <path
            d="M56 87C59 99 81 99 84 87Z"
            fill="#231F1A"
            stroke="#231F1A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M62 93C66 96.5 74 96.5 78 93" fill="#FF6B7B" />
          {/* Floating mini heart */}
          <path
            d="M113 38C113 35.8 115.5 34.4 117.3 36C119.1 34.4 121.6 35.8 121.6 38C121.6 41 117.3 44 117.3 44C117.3 44 113 41 113 38Z"
            fill="#FF4D5A"
          />
        </>
      ) : mood === 'happy' || mood === 'waving' || mood === 'gift' ? (
        <>
          {/* Bright smiling eyes with sparkle */}
          <circle cx="53" cy="74" r="5.4" fill="#231F1A" />
          <circle cx="87" cy="74" r="5.4" fill="#231F1A" />
          <circle cx="51" cy="72" r="2" fill="#FFFFFF" />
          <circle cx="85" cy="72" r="2" fill="#FFFFFF" />
          {/* Warm grin */}
          <path
            d="M57 87C61 95.5 79 95.5 83 87"
            stroke="#231F1A"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          {mood === 'gift' && (
            <path
              d="M22 44L24.5 50L30.5 52.5L24.5 55L22 61L19.5 55L13.5 52.5L19.5 50L22 44Z"
              fill="#FFB020"
            />
          )}
        </>
      ) : mood === 'okay' || mood === 'curious' ? (
        <>
          <circle cx="53" cy="75" r="5" fill="#231F1A" />
          <circle cx="87" cy="75" r="5" fill="#231F1A" />
          <circle cx="51.5" cy="73.5" r="1.8" fill="#FFFFFF" />
          <circle cx="85.5" cy="73.5" r="1.8" fill="#FFFFFF" />
          <path
            d={mood === 'curious' ? 'M60 89C64 93 76 93 80 88' : 'M61 89C66 91.5 74 91.5 79 89'}
            stroke="#231F1A"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </>
      ) : mood === 'unsure' ? (
        <>
          {/* Gentle puzzled brows & eyes */}
          <path d="M47 65L58 68" stroke="#231F1A" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M93 65L82 68" stroke="#231F1A" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="53" cy="76" r="4.5" fill="#231F1A" />
          <circle cx="87" cy="76" r="4.5" fill="#231F1A" />
          <path
            d="M59 91C63 87.5 68 87.5 71 90.5C74 93.5 78 92 81 89"
            stroke="#231F1A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      ) : (
        /* sleepy */
        <>
          <path d="M46 75C49.5 78.5 56.5 78.5 60 75" stroke="#231F1A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M80 75C83.5 78.5 90.5 78.5 94 75" stroke="#231F1A" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="70" cy="91" r="4.2" fill="#231F1A" />
          {/* Tiny bashful blue drop */}
          <path
            d="M107 49C107 49 112 55 112 58.2C112 60.8 109.8 63 107 63C104.2 63 102 60.8 102 58.2C102 55 107 49 107 49Z"
            fill="#60B5FF"
          />
        </>
      )}
    </motion.svg>
  );
};

interface OrangeJuiceGlassProgressProps {
  fillRatio: number;
}

/**
 * Cute animated Orange Juice Glass progress tracker that fills smoothly
 * with bright swirling orange juice as the user advances through steps.
 */
export const OrangeJuiceGlassProgress: React.FC<OrangeJuiceGlassProgressProps> = ({
  fillRatio,
}) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `glass-clip-${uid}`;
  const clamped = Math.max(0.06, Math.min(1, fillRatio));
  const innerBottom = 40;
  const innerTop = 10;
  const fillY = innerBottom - (innerBottom - innerTop) * clamped;

  return (
    <svg
      width="38"
      height="46"
      viewBox="0 0 42 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M9 11H33L30 41C29.8 42.6 28.4 44 26.8 44H15.2C13.6 44 12.2 42.6 12 41L9 11Z" />
        </clipPath>
      </defs>

      {/* Cute striped straw */}
      <path d="M27 11L32 3L36 4.5" stroke="#2E9B4B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Mini citrus wedge on rim */}
      <circle cx="10" cy="11" r="6" fill="#FFB020" stroke="#FF7A00" strokeWidth="1.8" />
      <path d="M10 6V16M5 11H15" stroke="#FFFBF2" strokeWidth="1.2" />

      {/* Glass background */}
      <path
        d="M8 10H34L30.8 41.5C30.5 43.8 28.6 45.5 26.2 45.5H15.8C13.4 45.5 11.5 43.8 11.2 41.5L8 10Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
        stroke="#231F1A"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Animated swirling Valencia juice fill */}
      <g clipPath={`url(#${clipId})`}>
        <motion.g
          animate={{ y: fillY }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        >
          <path
            d="M4 2C11 -1.5 17 4 24 1C30 -1.5 35 2.5 39 1V46H4V2Z"
            fill="#FF7A00"
          />
          <path
            d="M4 4C11 1.5 17 6 24 3.5C30 1.5 35 5 39 3.5V10H4V4Z"
            fill="#FFB020"
            fillOpacity="0.7"
          />
          <circle cx="17" cy="14" r="1.7" fill="#FFFBF2" fillOpacity="0.7" />
          <circle cx="24" cy="20" r="1.3" fill="#FFFBF2" fillOpacity="0.65" />
        </motion.g>
      </g>

      {/* Specular glass glint */}
      <path
        d="M12.5 16L14.3 36"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
};

/**
 * Radial citrus-droplet & sparkle burst rendered around a newly tapped option.
 */
export const CitrusSparkleBurst: React.FC<{ centered?: boolean }> = ({
  centered = false,
}) => {
  const reduced = useReducedMotion();
  if (reduced) return null;

  const particles = [
    { x: -34, y: -24, color: '#FF7A00', size: 7 },
    { x: 34, y: -22, color: '#FFB020', size: 8 },
    { x: -42, y: 6, color: '#2E9B4B', size: 6 },
    { x: 42, y: 8, color: '#FF7A00', size: 7 },
    { x: -20, y: 26, color: '#FFB020', size: 6 },
    { x: 22, y: 24, color: '#2E9B4B', size: 6 },
    { x: 0, y: -32, color: '#FF7A00', size: 7 },
  ];

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${
        centered
          ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
          : 'right-5 top-1/2 -translate-y-1/2'
      }`}
    >
      {particles.map((p, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: [0.6, 1.15, 0], opacity: [1, 1, 0] }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          className="absolute rounded-full block"
        />
      ))}
    </span>
  );
};

/**
 * Finale Dopamine Celebration Burst (confetti + flying mini orange slices & sparkles).
 */
export const CelebrationBurst: React.FC = () => {
  const reduced = useReducedMotion();
  if (reduced) return null;

  const confetti = [
    { left: '8%', delay: 0, color: '#FF7A00', kind: 'slice' },
    { left: '18%', delay: 0.12, color: '#FFB020', kind: 'dot' },
    { left: '28%', delay: 0.05, color: '#2E9B4B', kind: 'leaf' },
    { left: '40%', delay: 0.18, color: '#FF7A00', kind: 'dot' },
    { left: '52%', delay: 0.08, color: '#EE6B52', kind: 'slice' },
    { left: '64%', delay: 0.15, color: '#FFB020', kind: 'dot' },
    { left: '75%', delay: 0.03, color: '#2E9B4B', kind: 'leaf' },
    { left: '86%', delay: 0.1, color: '#FF7A00', kind: 'slice' },
    { left: '93%', delay: 0.2, color: '#1F87B5', kind: 'dot' },
  ] as const;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden z-10"
    >
      {confetti.map((piece, idx) => (
        <motion.div
          key={idx}
          initial={{ y: -24, opacity: 0, rotate: 0, scale: 0.7 }}
          animate={{
            y: [0, 110, 210],
            opacity: [0, 1, 1, 0],
            rotate: [0, idx % 2 === 0 ? 150 : -150, idx % 2 === 0 ? 300 : -300],
            scale: [0.8, 1.1, 0.9],
          }}
          transition={{
            duration: 2.3,
            delay: piece.delay,
            repeat: Infinity,
            repeatDelay: 1.6,
            ease: 'easeOut',
          }}
          style={{ left: piece.left }}
          className="absolute top-0"
        >
          {piece.kind === 'slice' ? (
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
              <path d="M1 1C1 6.5 5 11 10 11C15 11 19 6.5 19 1H1Z" fill={piece.color} />
              <path d="M4 2.5C4.5 6 7 8.5 10 8.5C13 8.5 15.5 6 16 2.5H4Z" fill="#FFFBF2" fillOpacity="0.6" />
            </svg>
          ) : piece.kind === 'leaf' ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12C2 5 6 2 12 2C12 8 9 12 2 12Z" fill={piece.color} />
            </svg>
          ) : (
            <span
              className="block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: piece.color }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};

/**
 * Clean lightweight inline SVG icon badges for single-choice booth option cards.
 */
export const BoothOptionIcon: React.FC<{ icon: string; active?: boolean }> = ({
  icon,
  active = false,
}) => {
  const stroke = active ? '#FFFFFF' : '#FF7A00';
  const accent = active ? '#FFFBF2' : '#2E9B4B';

  return (
    <span
      aria-hidden="true"
      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
        active ? 'bg-[#FF7A00] text-white' : 'bg-[#FFF3DC] text-[#FF7A00]'
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        {icon === 'water' && (
          <path d="M12 3C12 3 6 10.2 6 14.5C6 17.8 8.7 20.5 12 20.5C15.3 20.5 18 17.8 18 14.5C18 10.2 12 3 12 3Z" stroke={stroke} strokeWidth="2.1" strokeLinejoin="round" />
        )}
        {icon === 'plane' && (
          <path d="M21 16V14L13 9V3.5C13 2.7 12.3 2 11.5 2C10.7 2 10 2.7 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" stroke={stroke} strokeWidth="1.9" strokeLinejoin="round" />
        )}
        {icon === 'coffee' && (
          <>
            <path d="M5 9H16V15C16 17.8 13.8 20 11 20H10C7.2 20 5 17.8 5 15V9Z" stroke={stroke} strokeWidth="2" />
            <path d="M16 10.5H18C19.4 10.5 20.5 11.6 20.5 13C20.5 14.4 19.4 15.5 18 15.5H16" stroke={stroke} strokeWidth="2" />
            <path d="M8 5.5V7M12 4.5V7" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {icon === 'carton' && (
          <>
            <path d="M7 9L10 4H14L17 9V20H7V9Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M7 9H17" stroke={stroke} strokeWidth="2" />
          </>
        )}
        {icon === 'citrus' && (
          <>
            <circle cx="12" cy="13" r="7.5" stroke={stroke} strokeWidth="2.1" />
            <path d="M12 5.5C13.5 3.2 16 2.8 18 3.5" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
            <path d="M12 9V17M8.5 13H15.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          </>
        )}
        {icon === 'spark' && (
          <path d="M12 3L14.5 9.5L21 12L14.5 14.5L12 21L9.5 14.5L3 12L9.5 9.5L12 3Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        )}
        {icon === 'thumb-up' && (
          <path d="M7 11V20H4V11H7ZM7 11L11.2 4.5C12 3.3 13.8 3.9 13.8 5.4V9H18.5C19.9 9 20.9 10.3 20.6 11.7L19.4 17.7C19.1 19 18 20 16.6 20H7" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        )}
        {icon === 'pause' && (
          <>
            <circle cx="12" cy="12" r="8.5" stroke={stroke} strokeWidth="2" />
            <path d="M9 14.5C10 13.5 14 13.5 15 14.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <circle cx="9.5" cy="10" r="1" fill={stroke} />
            <circle cx="14.5" cy="10" r="1" fill={stroke} />
          </>
        )}
        {icon === 'skip' && (
          <>
            <circle cx="12" cy="12" r="8.5" stroke={stroke} strokeWidth="2" />
            <path d="M9 9L15 15M15 9L9 15" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {icon === 'wallet' && (
          <>
            <rect x="3.5" y="6.5" width="17" height="12" rx="2.5" stroke={stroke} strokeWidth="2" />
            <path d="M15 12.5H20.5" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        {icon === 'spill' || icon === 'lid' ? (
          <>
            <path d="M7 8H17L15.8 20H8.2L7 8Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M5.5 8H18.5M9.5 5H14.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </>
        ) : null}
        {icon === 'nut' || icon === 'box' || icon === 'combo' ? (
          <>
            <path d="M4.5 9L12 5L19.5 9V16.5L12 20.5L4.5 16.5V9Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            <path d="M12 12.5V20.5M4.5 9L12 12.5L19.5 9" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
          </>
        ) : null}
        {icon === 'breeze' || icon === 'chill' ? (
          <>
            <path d="M4 9H15.5C17.2 9 18.5 7.7 18.5 6C18.5 4.3 17.2 3 15.5 3" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <path d="M4 14H18C19.7 14 21 15.3 21 17C21 18.7 19.7 20 18 20" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </>
        ) : null}
        {icon === 'bolt' && (
          <path d="M13 3L5.5 13H12L11 21L18.5 11H12L13 3Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        )}
        {icon === 'sun' && (
          <>
            <circle cx="12" cy="12" r="4.5" stroke={stroke} strokeWidth="2" />
            <path d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M18.4 5.6L17 7M7 17L5.6 18.4" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {icon === 'cup' || icon === 'drop' ? (
          <path d="M7 6H17L15.5 19.5H8.5L7 6Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        ) : null}
        {icon === 'shield' && (
          <path d="M12 3L19 6V11.5C19 16.2 16 19.6 12 21C8 19.6 5 16.2 5 11.5V6L12 3Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        )}
      </svg>
    </span>
  );
};
