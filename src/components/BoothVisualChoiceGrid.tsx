import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CitrusSparkleBurst } from './OrangeMascot';
import type { VisualChoiceIconId, VisualChoiceOption } from '../data/feedbackConfig';

const DISPLAY_FONT_CLASS = "font-['Fredoka','Bricolage_Grotesque',sans-serif]";

interface BoothVisualOptionSvgProps {
  icon: VisualChoiceIconId;
  color: string;
  accentColor?: string;
}

/**
 * Crisp, friendly, high-contrast inline SVG icons for all Booth Questions (Q1–Q6).
 * Designed for instant outdoor-sunlight recognition across iOS and Android without emojis.
 */
const BoothVisualOptionSvg: React.FC<BoothVisualOptionSvgProps> = ({
  icon,
  color,
  accentColor,
}) => {
  switch (icon) {
    /* ==================== Q1: FIRST IMPRESSION RATING ==================== */
    case 'q1-ecstatic':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16.5" r="10.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.2" />
          {/* Starry ecstatic eyes */}
          <path d="M11.6 11.2L12.5 13.1L14.4 14L12.5 14.9L11.6 16.8L10.7 14.9L8.8 14L10.7 13.1L11.6 11.2Z" fill={color} />
          <path d="M20.4 11.2L21.3 13.1L23.2 14L21.3 14.9L20.4 16.8L19.5 14.9L17.6 14L19.5 13.1L20.4 11.2Z" fill={color} />
          {/* Big joyful laugh */}
          <path d="M11.2 19C12.5 23.2 19.5 23.2 20.8 19H11.2Z" fill={color} stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          {/* Tiny floating heart */}
          <path d="M24.2 6.8C24.2 5.6 25.6 4.9 26.5 5.8C27.4 4.9 28.8 5.6 28.8 6.8C28.8 8.4 26.5 10 26.5 10C26.5 10 24.2 8.4 24.2 6.8Z" fill={accentColor || '#E11D48'} />
        </svg>
      );

    case 'q1-happy':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2.2" />
          <path d="M10.5 14.5C11.2 12.8 13.2 12.8 13.9 14.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18.1 14.5C18.8 12.8 20.8 12.8 21.5 14.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M11 18.8C12.5 22.2 19.5 22.2 21 18.8" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );

    case 'q1-okay':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.2" />
          <circle cx="12.2" cy="14" r="1.7" fill={color} />
          <circle cx="19.8" cy="14" r="1.7" fill={color} />
          <path d="M12 19.5C13.8 20.8 18.2 20.8 20 19.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'q1-unsure':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2.2" />
          <circle cx="12.2" cy="14.2" r="1.6" fill={color} />
          <circle cx="19.8" cy="14.2" r="1.6" fill={color} />
          <path d="M11.2 20.2C12.8 18.6 14.6 18.6 16 20C17.4 21.4 19.2 21.2 20.8 19.6" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'q1-sleepy':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16.5" r="10.5" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2.2" />
          <path d="M10.2 14.5C11.2 16 13.2 16 14.2 14.5" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M17.8 14.5C18.8 16 20.8 16 21.8 14.5" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M12.5 21.2C14.2 19.6 17.8 19.6 19.5 21.2" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M25.2 7.5C25.2 7.5 23.2 10.2 23.2 11.6C23.2 12.7 24.1 13.6 25.2 13.6C26.3 13.6 27.2 12.7 27.2 11.6C27.2 10.2 25.2 7.5 25.2 7.5Z" fill="#38BDF8" />
        </svg>
      );

    /* ==================== Q2: PRE-FLIGHT DRINK HABITS ==================== */
    case 'q2-water':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="11.5"
            y="4"
            width="6"
            height="3"
            rx="1.2"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="2.1"
          />
          <path
            d="M11 7H18L19.8 11.2C20.2 12 20.5 12.9 20.5 13.8V24.5C20.5 26.2 19.2 27.5 17.5 27.5H11.5C9.8 27.5 8.5 26.2 8.5 24.5V13.8C8.5 12.9 8.8 12 9.2 11.2L11 7Z"
            fill="#FFFFFF"
            fillOpacity="0.8"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M8.8 17.5C11.2 16.3 13.5 18.7 15.8 17.5C17.5 16.6 19 17 20.2 17.6V24.5C20.2 26 19 27.2 17.5 27.2H11.5C10 27.2 8.8 26 8.8 24.5V17.5Z"
            fill={color}
            fillOpacity="0.26"
          />
          <path
            d="M24.8 8.2C24.8 8.2 21.8 12 21.8 14C21.8 15.7 23.1 17 24.8 17C26.5 17 27.8 15.7 27.8 14C27.8 12 24.8 8.2 24.8 8.2Z"
            fill={color}
            fillOpacity="0.24"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12.2 14.2H16.8" stroke={color} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'q2-plane':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M5.5 25.5H26.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M5.2 18.8L8.4 17.8L11.1 19.3L16.3 16.3L10.8 9.2L13.5 7.9L21.1 13.5L25.2 11.2C26.5 10.5 28 11.1 28.4 12.2C28.8 13.3 28.1 14.6 26.9 15.2L12.6 22.3C11.4 22.9 10 22.8 8.9 22.1L5.2 18.8Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'q2-coffee':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6.5 13H20V21.5C20 24.5 17.5 27 14.5 27H12C9 27 6.5 24.5 6.5 21.5V13Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M20 15H22.2C23.9 15 25.2 16.3 25.2 18C25.2 19.7 23.9 21 22.2 21H20"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M10.5 9.8C10.5 8.2 12 7.5 11.2 5.6" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M15.2 9.8C15.2 8.2 16.7 7.5 15.9 5.6" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="24.5" cy="9.2" r="2.2" fill={accentColor || '#D97706'} fillOpacity="0.35" stroke={color} strokeWidth="1.7" />
          <circle cx="21.2" cy="6.2" r="1.3" fill={color} />
          <circle cx="27.2" cy="12.5" r="1.1" fill={color} />
        </svg>
      );

    case 'q2-carton':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M19.5 10.5V5.8C19.5 5.1 20 4.6 20.7 4.6H25"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 10.5H22.5L23.5 13.5V25.5C23.5 26.6 22.6 27.5 21.5 27.5H10.5C9.4 27.5 8.5 26.6 8.5 25.5V13.5L9.5 10.5Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M8.7 13.5H23.3" stroke={color} strokeWidth="2" />
          <circle cx="16" cy="20.5" r="3.6" fill="#FFB020" fillOpacity="0.55" stroke={color} strokeWidth="1.8" />
          <path d="M16 16.7C17 15.6 18.4 15.5 19.2 16.1" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'q2-fresh-glass':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M19.5 10L23.2 4.2L26.2 5.2"
            stroke="#2E9B4B"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.8" cy="10.2" r="4.6" fill="#FFB020" stroke={color} strokeWidth="2" />
          <path d="M9.8 6.8V13.6M6.4 10.2H13.2" stroke="#FFFBF2" strokeWidth="1.3" />
          <path
            d="M9.5 10.5H23.5L21.4 26C21.2 27.1 20.3 27.8 19.2 27.8H13.8C12.7 27.8 11.8 27.1 11.6 26L9.5 10.5Z"
            fill="#FFFFFF"
            fillOpacity="0.85"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M10.7 15.5C13.5 14.3 18.5 16.7 22.3 15.4L21 25.5C20.9 26.2 20.2 26.7 19.4 26.7H13.6C12.8 26.7 12.1 26.2 12 25.5L10.7 15.5Z"
            fill={color}
            fillOpacity="0.34"
          />
          <path d="M13.2 18.5L14 23.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    /* ==================== Q3: WOULD YOU BUY AT THE AIRPORT ==================== */
    case 'q3-definitely-yes':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Radiant sparkle star + confident checkmark badge */}
          <path
            d="M16 4.5L19.1 12.4L27 15.5L19.1 18.6L16 26.5L12.9 18.6L5 15.5L12.9 12.4L16 4.5Z"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="24.2" cy="8.2" r="2.2" fill={accentColor || '#16A34A'} fillOpacity="0.35" stroke={accentColor || '#16A34A'} strokeWidth="1.7" />
          <path d="M7.5 23.5L8.3 25.2L10 26L8.3 26.8L7.5 28.5L6.7 26.8L5 26L6.7 25.2L7.5 23.5Z" fill={color} />
        </svg>
      );

    case 'q3-probably-yes':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M10.5 14.5V25.5H6.8C6 25.5 5.4 24.9 5.4 24.1V15.9C5.4 15.1 6 14.5 6.8 14.5H10.5ZM10.5 14.5L15.2 6.8C16.1 5.4 18.2 6 18.2 7.7V12H23.6C25.3 12 26.5 13.6 26.1 15.3L24.5 22.6C24.2 24.3 22.7 25.5 21 25.5H10.5"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'q3-probably-not':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Thoughtful speech-bubble / hesitation dots */}
          <path
            d="M6.5 14.5C6.5 9.5 10.8 6 16 6C21.2 6 25.5 9.5 25.5 14.5C25.5 19.5 21.2 23 16 23H11.5L7 26.5V20.5C6.7 18.8 6.5 16.7 6.5 14.5Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="11.8" cy="14.5" r="1.5" fill={color} />
          <circle cx="16" cy="14.5" r="1.5" fill={color} />
          <circle cx="20.2" cy="14.5" r="1.5" fill={color} />
        </svg>
      );

    case 'q3-definitely-not':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="10.2" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2.2" />
          <path d="M12 12L20 20M20 12L12 20" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    /* ==================== Q3b: BIGGEST REASON IF NOT BUYING ==================== */
    case 'q3b-usual-drink':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 13.5H18.5V21.2C18.5 24 16.2 26.2 13.5 26.2H11C8.2 26.2 6 24 6 21.2V13.5Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M18.5 15.2H20.4C21.9 15.2 23 16.3 23 17.8C23 19.3 21.9 20.4 20.4 20.4H18.5" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M9.8 10C9.8 8.6 11 7.8 10.4 6.2M14 10C14 8.6 15.2 7.8 14.6 6.2" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path
            d="M25.5 7.5C25.5 7.5 22.8 11 22.8 12.8C22.8 14.3 24 15.5 25.5 15.5C27 15.5 28.2 14.3 28.2 12.8C28.2 11 25.5 7.5 25.5 7.5Z"
            fill={accentColor || '#0284C7'}
            fillOpacity="0.25"
            stroke={accentColor || '#0284C7'}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'q3b-price':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Crisp wallet with clasp */}
          <rect
            x="5"
            y="8.5"
            width="22"
            height="16"
            rx="3.5"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
          />
          <path d="M8.5 8.5L19.5 5.8C21 5.4 22.5 6.5 22.5 8V8.5" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M20.5 14H27V19H20.5C19.1 19 18 17.9 18 16.5C18 15.1 19.1 14 20.5 14Z"
            fill="#FFFFFF"
            fillOpacity="0.85"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="21" cy="16.5" r="1.2" fill={color} />
        </svg>
      );

    case 'q3b-taste':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Tangy citrus half wedge + zesty zigzag spark */}
          <path
            d="M5.5 15.5H26.5C26.5 21.3 21.8 26 16 26C10.2 26 5.5 21.3 5.5 15.5Z"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M16 15.5V25.5M16 15.5L10.5 23.2M16 15.5L21.5 23.2" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M11 10.5L13.5 7.5L16 10.5L18.5 7.5L21 10.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'q3b-spill':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Slightly tilted cup + splash droplets */}
          <g transform="rotate(-14 14 17)">
            <path d="M8.5 11H19.5L18 24.5C17.9 25.4 17.2 26 16.3 26H11.7C10.8 26 10.1 25.4 10 24.5L8.5 11Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M7.5 11H20.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <path d="M23.5 10.5C23.5 10.5 21.2 13.4 21.2 14.9C21.2 16.1 22.2 17.1 23.5 17.1C24.8 17.1 25.8 16.1 25.8 14.9C25.8 13.4 23.5 10.5 23.5 10.5Z" fill={color} fillOpacity="0.32" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="25.5" cy="21" r="1.6" fill={color} />
        </svg>
      );

    case 'q3b-no-nuts':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Almond inside gentle skip circle */}
          <ellipse
            cx="16"
            cy="16"
            rx="4.2"
            ry="6.2"
            transform="rotate(-16 16 16)"
            fill={color}
            fillOpacity="0.24"
            stroke={color}
            strokeWidth="2"
          />
          <circle cx="16" cy="16" r="10.5" stroke={color} strokeWidth="2.2" />
          <path d="M8.8 8.8L23.2 23.2" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    /* ==================== Q4: WHY PICK CITRAAHA ==================== */
    case 'q4-pure-orange':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 10.5C16.8 6.4 21 4.8 24.5 6.8C22.4 10.4 18.6 11.6 16 10.5Z"
            fill="#16A34A"
            fillOpacity="0.28"
            stroke={accentColor || '#16A34A'}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 10.8C14.8 8.4 12.6 7.5 10.5 8.2"
            stroke={accentColor || '#16A34A'}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="16" cy="19" r="8.5" fill="#FF7A00" fillOpacity="0.22" stroke={color} strokeWidth="2.2" />
          <circle cx="16" cy="19" r="5.6" stroke={color} strokeWidth="1.5" strokeOpacity="0.65" />
          <path
            d="M16 13.4V24.6M10.4 19H21.6M12.1 15.1L19.9 22.9M19.9 15.1L12.1 22.9"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'q4-combo':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M11.5 10.5L13.5 5.2L16 6" stroke="#2E9B4B" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M5.5 11H15.5L14.2 25.5C14.1 26.3 13.4 27 12.5 27H8.5C7.6 27 6.9 26.3 6.8 25.5L5.5 11Z"
            fill="#FF7A00"
            fillOpacity="0.25"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M6.2 15.2H14.8" stroke={color} strokeWidth="1.7" />
          <path
            d="M17.5 17.5H27.2L26.2 25.6C26.1 26.4 25.4 27 24.5 27H20.2C19.3 27 18.6 26.4 18.5 25.6L17.5 17.5Z"
            fill={color}
            fillOpacity="0.22"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <ellipse cx="20.6" cy="15.8" rx="2.1" ry="2.8" transform="rotate(-18 20.6 15.8)" fill="#9A3412" fillOpacity="0.32" stroke="#9A3412" strokeWidth="1.7" />
          <ellipse cx="24.2" cy="15.6" rx="2" ry="2.7" transform="rotate(18 24.2 15.6)" fill="#9A3412" fillOpacity="0.32" stroke="#9A3412" strokeWidth="1.7" />
        </svg>
      );

    case 'q4-breeze':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M4.5 13.5H16.5C18.4 13.5 20 12 20 10C20 8.1 18.4 6.6 16.5 6.6C15 6.6 13.8 7.5 13.3 8.8"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M4.5 18.8H19.8C21.6 18.8 23 20.2 23 22C23 23.8 21.6 25.2 19.8 25.2C18.4 25.2 17.3 24.4 16.8 23.2"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M25.2 7.5C25.2 7.5 22.2 11.4 22.2 13.5C22.2 15.2 23.5 16.5 25.2 16.5C26.9 16.5 28.2 15.2 28.2 13.5C28.2 11.4 25.2 7.5 25.2 7.5Z"
            fill={color}
            fillOpacity="0.24"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 22.5L9.4 24.5L11.4 25.4L9.4 26.3L8.5 28.3L7.6 26.3L5.6 25.4L7.6 24.5L8.5 22.5Z"
            fill={accentColor || '#FF7A00'}
          />
        </svg>
      );

    case 'q4-quick':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 10.5H17.5M8.2 7.5H15.3L16.3 10.5H7.2L8.2 7.5Z"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 10.5H16L14.8 25.5C14.7 26.4 14 27 13.1 27H10.4C9.5 27 8.8 26.4 8.7 25.5L7.5 10.5Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M24.2 6.2L18.4 16H22.6L21.3 25.8L27.5 14.8H23.2L24.2 6.2Z"
            fill="#FFB020"
            fillOpacity="0.65"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'q4-sun':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="6.6" fill="#FACC15" fillOpacity="0.45" stroke={color} strokeWidth="2.2" />
          <circle cx="13.8" cy="14.8" r="1" fill={color} />
          <circle cx="18.2" cy="14.8" r="1" fill={color} />
          <path d="M13.5 17.8C14.4 19 17.6 19 18.5 17.8" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M16 4.2V6.8M16 25.2V27.8M4.2 16H6.8M25.2 16H27.8M7.6 7.6L9.5 9.5M22.5 22.5L24.4 24.4M24.4 7.6L22.5 9.5M9.5 22.5L7.6 24.4"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'q4-usual':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M23.5 13.5C22.3 9.7 18.8 7.2 14.8 7.5C10.8 7.8 7.7 10.9 7.5 14.9" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M20.2 12.6L23.8 14.2L25.2 10.5" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 18.5C9.7 22.3 13.2 24.8 17.2 24.5C21.2 24.2 24.3 21.1 24.5 17.1" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M11.8 19.4L8.2 17.8L6.8 21.5" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ==================== Q5: AIRPORT PRICE TIERS ==================== */
    case 'q5-tier-1':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Single crisp coin */}
          <circle cx="16" cy="16" r="9.5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2.2" />
          <circle cx="16" cy="16" r="6" stroke={color} strokeWidth="1.6" strokeDasharray="2.5 2.5" />
          <circle cx="16" cy="16" r="2.2" fill={color} />
        </svg>
      );

    case 'q5-tier-2':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Two neatly stacked coins */}
          <ellipse cx="16" cy="12" rx="8.5" ry="4" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="2.1" />
          <path d="M7.5 12V16.8C7.5 19 11.3 20.8 16 20.8C20.7 20.8 24.5 19 24.5 16.8V12" stroke={color} strokeWidth="2.1" />
          <path d="M7.5 16.8V21.5C7.5 23.7 11.3 25.5 16 25.5C20.7 25.5 24.5 23.7 24.5 21.5V16.8" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="2.1" />
        </svg>
      );

    case 'q5-tier-3':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Crisp folded banknote / ticket */}
          <rect x="4.8" y="9.2" width="22.4" height="13.6" rx="3" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2.2" />
          <circle cx="16" cy="16" r="3.4" fill={color} fillOpacity="0.26" stroke={color} strokeWidth="1.9" />
          <circle cx="9.2" cy="16" r="1.2" fill={color} />
          <circle cx="22.8" cy="16" r="1.2" fill={color} />
        </svg>
      );

    case 'q5-tier-4':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Crisp sparkling gem */}
          <path
            d="M10.2 7.5H21.8L26.8 13.5L16 25.5L5.2 13.5L10.2 7.5Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M5.5 13.5H26.5M10.5 7.7L12.8 13.5L16 25.2L19.2 13.5L21.5 7.7" stroke={color} strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );

    /* ==================== Q6: ONE TWEAK BEFORE AIRPORTS ==================== */
    case 'q6-great':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M10.5 14.5V25.5H6.8C6 25.5 5.4 24.9 5.4 24.1V15.9C5.4 15.1 6 14.5 6.8 14.5H10.5ZM10.5 14.5L15.2 6.8C16.1 5.4 18.2 6 18.2 7.7V12H23.6C25.3 12 26.5 13.6 26.1 15.3L24.5 22.6C24.2 24.3 22.7 25.5 21 25.5H10.5"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M25.2 5.2L26 7.2L28 8L26 8.8L25.2 10.8L24.4 8.8L22.4 8L24.4 7.2L25.2 5.2Z"
            fill={color}
          />
        </svg>
      );

    case 'q6-cold':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 4.5V27.5M5.8 10.2L26.2 21.8M26.2 10.2L5.8 21.8" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M13 7.2L16 10L19 7.2M13 24.8L16 22L19 24.8M7.5 14L10.8 13L9.8 9.8M24.5 18L21.2 19L22.2 22.2M22.2 9.8L21.2 13L24.5 14M9.8 22.2L10.8 19L7.5 18"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="2.3" fill="#E0F2FE" stroke={color} strokeWidth="2" />
        </svg>
      );

    case 'q6-bottle':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="11.5" y="4.2" width="9" height="4" rx="1.4" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="2.1" />
          <path d="M14.5 4.4V8M17.5 4.4V8" stroke={color} strokeWidth="1.5" />
          <path
            d="M12.2 8.2H19.8L22.2 12.2C22.7 13 23 14 23 15V24.5C23 26.2 21.7 27.5 20 27.5H12C10.3 27.5 9 26.2 9 24.5V15C9 14 9.3 13 9.8 12.2L12.2 8.2Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M16 14.8L19.6 16.4V19.3C19.6 21.4 18.1 23 16 23.8C13.9 23 12.4 21.4 12.4 19.3V16.4L16 14.8Z"
            fill="#FFFFFF"
            fillOpacity="0.85"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M14.6 19.3L15.6 20.3L17.6 18.2" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'q6-less-pulp':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5.5 11.5H26.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M7.5 11.5C8.5 16.8 11.8 19.5 16 19.5C20.2 19.5 23.5 16.8 24.5 11.5"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12.2 11.7V18.6M16 11.7V19.3M19.8 11.7V18.6" stroke={color} strokeWidth="1.5" strokeOpacity="0.6" />
          <path
            d="M16 21.8C16 21.8 13.6 24.6 13.6 26C13.6 27.3 14.7 28.4 16 28.4C17.3 28.4 18.4 27.3 18.4 26C18.4 24.6 16 21.8 16 21.8Z"
            fill={color}
            fillOpacity="0.32"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M7.5 25.5C9 24.5 10.5 26.5 12 25.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <path d="M20 25.5C21.5 24.5 23 26.5 24.5 25.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </svg>
      );

    case 'q6-nutbox':
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="12.8" cy="12.2" rx="2.8" ry="4.2" transform="rotate(-22 12.8 12.2)" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="2" />
          <ellipse cx="19.2" cy="12" rx="2.8" ry="4.2" transform="rotate(22 19.2 12)" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="2" />
          <path
            d="M5.5 14.5H26.5L24.5 25.2C24.3 26.4 23.2 27.2 22 27.2H10C8.8 27.2 7.7 26.4 7.5 25.2L5.5 14.5Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M11.5 20.8H20.5" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'q6-hygiene':
    default:
      return (
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4.5L25.5 8.4V15.5C25.5 21.5 21.5 25.8 16 27.8C10.5 25.8 6.5 21.5 6.5 15.5V8.4L16 4.5Z"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M11.8 16.2L14.8 19.2L20.8 13" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

interface BoothVisualChoiceGridProps {
  questionKey: 'q1' | 'q2' | 'q3' | 'q3b' | 'q4' | 'q5' | 'q6';
  headingId: string;
  options: readonly VisualChoiceOption[];
  selectedValue: string;
  justTappedKey: string | null;
  onSelect: (option: VisualChoiceOption, tapKey: string) => void;
  onOptionHover?: (option: VisualChoiceOption | null) => void;
}

/**
 * Clean 2-column visual icon-first card grid used across all Booth Questions (Q1–Q6).
 * Features large pastel icon badges (54px), centered short rounded labels,
 * optional top-left rating chips, symmetrical centering for 5-item grids,
 * and Citraaha's signature spring tap delight.
 */
export const BoothVisualChoiceGrid: React.FC<BoothVisualChoiceGridProps> = ({
  questionKey,
  headingId,
  options,
  selectedValue,
  justTappedKey,
  onSelect,
  onOptionHover,
}) => {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="grid grid-cols-2 gap-3"
      role="radiogroup"
      aria-labelledby={headingId}
      data-testid={`visual-choice-grid-${questionKey}`}
    >
      {options.map((opt, idx) => {
        const isSelected = selectedValue === opt.value;
        const tapKey = `${questionKey}-${opt.value}`;
        const bursting = justTappedKey === tapKey;
        const isOddLast = options.length % 2 === 1 && idx === options.length - 1;
        const accessibleName = opt.cornerTag
          ? `${opt.cornerTag} — ${opt.shortLabel}`
          : opt.shortLabel;

        return (
          <motion.button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={accessibleName}
            whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            onMouseEnter={onOptionHover ? () => onOptionHover(opt) : undefined}
            onMouseLeave={onOptionHover ? () => onOptionHover(null) : undefined}
            onFocus={onOptionHover ? () => onOptionHover(opt) : undefined}
            onBlur={onOptionHover ? () => onOptionHover(null) : undefined}
            onClick={() => onSelect(opt, tapKey)}
            className={`relative flex flex-col items-center justify-center text-center rounded-2xl border-2 px-3 py-4 min-h-[126px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00] ${
              isOddLast ? 'col-span-2 w-[calc(50%-0.375rem)] mx-auto' : 'w-full'
            } ${
              isSelected
                ? 'bg-[#FFF3E0] border-[#FF7A00] ring-4 ring-[#FF7A00]/20 shadow-[0_6px_18px_rgba(255,122,0,0.22)]'
                : 'bg-[#FFFDF9] border-[#231F1A]/10 hover:border-[#FFB020] hover:bg-[#FFF9EE] shadow-[0_3px_0_0_rgba(35,31,26,0.06)]'
            }`}
          >
            {/* Optional Top-Left Rating Chip (e.g., 5..1 on Q1) */}
            {opt.cornerTag && (
              <span
                aria-hidden="true"
                className={`${DISPLAY_FONT_CLASS} absolute top-2.5 left-2.5 min-w-[24px] h-6 px-1.5 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-[#FF7A00] text-white'
                    : 'bg-[#FFF1D6] text-[#B84E00] border border-[#FFB020]/45'
                }`}
              >
                {opt.cornerTag}
              </span>
            )}

            {/* Corner Checkmark Pop-In */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={
                isSelected
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.88, opacity: 0.85 }
              }
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={`absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                isSelected
                  ? 'bg-[#2E9B4B] text-white shadow-xs'
                  : 'border-2 border-[#231F1A]/15 bg-white/80'
              }`}
            >
              {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </motion.span>

            {/* Large 54px Soft Pastel Icon Badge */}
            <span
              aria-hidden="true"
              style={{
                backgroundColor: opt.badgeBg,
                borderColor: isSelected ? '#FF7A00' : opt.badgeBorder,
              }}
              className={`w-[54px] h-[54px] rounded-[18px] border-[1.5px] flex items-center justify-center shrink-0 transition-transform duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ${
                isSelected ? 'scale-105' : ''
              }`}
            >
              <BoothVisualOptionSvg
                icon={opt.icon}
                color={opt.iconColor}
                accentColor={opt.accentColor}
              />
            </span>

            {/* Crisp Bold Rounded Short Label */}
            <span
              className={`${DISPLAY_FONT_CLASS} mt-2.5 font-semibold text-[14px] sm:text-[15px] leading-[1.2] text-[#231F1A] max-w-[16ch]`}
            >
              {opt.shortLabel}
            </span>

            {bursting && <CitrusSparkleBurst centered />}
          </motion.button>
        );
      })}
    </div>
  );
};
