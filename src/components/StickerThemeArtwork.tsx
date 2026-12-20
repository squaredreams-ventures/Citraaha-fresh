import React from 'react';
import type { StickerThemeId } from '../data/feedbackConfig';

interface StickerThemeArtworkProps {
  themeId: StickerThemeId;
  className?: string;
  size?: number;
}

/**
 * Collectible inline SVG sticker doodles for the 5 Citraaha sticker themes:
 * 1. Be Kind (soft peach/coral + heart)
 * 2. Think Big (sunny yellow/amber + star/rocket)
 * 3. Sharing is Caring (fresh leaf green + two citrus halves)
 * 4. Friendship (sky blue/teal + smiling orange duo/spark)
 * 5. Be Brave (bold tangerine/berry + lightning/crown)
 */
export const StickerThemeArtwork: React.FC<StickerThemeArtworkProps> = ({
  themeId,
  className = '',
  size = 64,
}) => {
  switch (themeId) {
    case 'be-kind':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="72" height="72" rx="22" fill="#FFF1EC" />
          {/* Soft peach/coral smiling heart */}
          <path
            d="M40 62C40 62 17 48.2 17 32.5C17 24.5 23.2 19 30.5 19C34.8 19 38.2 21.2 40 24.5C41.8 21.2 45.2 19 49.5 19C56.8 19 63 24.5 63 32.5C63 48.2 40 62 40 62Z"
            fill="#EE6B52"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Rosy inner smile */}
          <circle cx="32.5" cy="35" r="2.3" fill="#FFFBF2" />
          <circle cx="47.5" cy="35" r="2.3" fill="#FFFBF2" />
          <path
            d="M34 42.5C36.6 46 43.4 46 46 42.5"
            stroke="#FFFBF2"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Tiny golden sparkle */}
          <path d="M62 14L63.5 18L67.5 19.5L63.5 21L62 25L60.5 21L56.5 19.5L60.5 18L62 14Z" fill="#FFB020" />
        </svg>
      );

    case 'think-big':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="72" height="72" rx="22" fill="#FFF8E2" />
          {/* Orbiting stars */}
          <path d="M21 20L22.6 24.4L27 26L22.6 27.6L21 32L19.4 27.6L15 26L19.4 24.4L21 20Z" fill="#FFB020" />
          <circle cx="60" cy="23" r="3" fill="#FF7A00" />
          {/* Cute citrus rocket blasting upward */}
          <path
            d="M40 14C48 21 52 31 52 44L47 50H33L28 44C28 31 32 21 40 14Z"
            fill="#FFB020"
            stroke="#E89200"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M28 41L20 49L29 51" fill="#FF7A00" stroke="#E89200" strokeWidth="2" strokeLinejoin="round" />
          <path d="M52 41L60 49L51 51" fill="#FF7A00" stroke="#E89200" strokeWidth="2" strokeLinejoin="round" />
          {/* Rocket window star */}
          <circle cx="40" cy="34" r="7" fill="#FFFBF2" stroke="#E89200" strokeWidth="2" />
          <path d="M40 29.5L41.4 32.8L44.8 34L41.4 35.2L40 38.5L38.6 35.2L35.2 34L38.6 32.8L40 29.5Z" fill="#FF7A00" />
          {/* Flame tail */}
          <path d="M35 52C35 58 40 65 40 65C40 65 45 58 45 52H35Z" fill="#FF7A00" />
        </svg>
      );

    case 'sharing-is-caring':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="72" height="72" rx="22" fill="#EEF9F1" />
          {/* Twin green leaves above */}
          <path d="M40 22C42 14 49 12 54 15C51 21 45 23 40 22Z" fill="#2E9B4B" />
          <path d="M40 22C38 14 31 12 26 15C29 21 35 23 40 22Z" fill="#46BD66" />
          {/* Left shared Valencia orange half */}
          <path
            d="M36 26C24.5 26 15 35.2 15 46.5C15 57.8 24.5 67 36 67V26Z"
            fill="#FF7A00"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M36 46.5H21.5M36 46.5L25.5 36M36 46.5L25.5 57" stroke="#FFFBF2" strokeWidth="2" strokeLinecap="round" />
          {/* Right shared Valencia orange half */}
          <path
            d="M44 26C55.5 26 65 35.2 65 46.5C65 57.8 55.5 67 44 67V26Z"
            fill="#FFB020"
            stroke="#2E9B4B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M44 46.5H58.5M44 46.5L54.5 36M44 46.5L54.5 57" stroke="#FFFBF2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'friendship':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="72" height="72" rx="22" fill="#ECF8FD" />
          {/* Sky-blue friendship spark */}
          <path d="M40 11L42 16.5L47.5 18.5L42 20.5L40 26L38 20.5L32.5 18.5L38 16.5L40 11Z" fill="#1F87B5" />
          {/* Smiling orange duo */}
          <circle cx="29" cy="46" r="16" fill="#FFB020" stroke="#1F87B5" strokeWidth="2.4" />
          <circle cx="51" cy="46" r="16" fill="#FF7A00" stroke="#FFFFFF" strokeWidth="2.6" />
          {/* Cute faces on both */}
          <circle cx="24" cy="44" r="1.9" fill="#231F1A" />
          <circle cx="33" cy="44" r="1.9" fill="#231F1A" />
          <path d="M25.5 49.5C27.5 52 30.5 52 32.5 49.5" stroke="#231F1A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="46.5" cy="44" r="2" fill="#FFFBF2" />
          <circle cx="55.5" cy="44" r="2" fill="#FFFBF2" />
          <path d="M47.5 49.5C49.5 52.2 52.5 52.2 54.5 49.5" stroke="#FFFBF2" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );

    case 'be-brave':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="72" height="72" rx="22" fill="#FFF0F3" />
          {/* Bold tangerine/berry crown */}
          <path
            d="M22 30L26 16L35 23L40 13L45 23L54 16L58 30H22Z"
            fill="#FFB020"
            stroke="#D94B6A"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Bold berry badge with lightning bolt */}
          <circle cx="40" cy="49" r="19" fill="#D94B6A" stroke="#FFFFFF" strokeWidth="2.6" />
          <path
            d="M42.5 36L31.5 50.5H39.5L37.5 62L48.5 47.5H40.5L42.5 36Z"
            fill="#FFB020"
            stroke="#FFFBF2"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
