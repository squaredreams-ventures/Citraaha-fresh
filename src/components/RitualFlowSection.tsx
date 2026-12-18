import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  computeRitualStageStates,
  type RitualStageStatus,
} from '../utils/scrollytelling';

interface RitualStageMeta {
  id: 'procure' | 'sanitize' | 'load' | 'extract' | 'serve';
  number: string;
  title: string;
  microSpec: string;
}

const STAGES: RitualStageMeta[] = [
  {
    id: 'procure',
    number: '01',
    title: 'Procure',
    microSpec: 'Egypt & SA · 12.5°+ Brix',
  },
  {
    id: 'sanitize',
    number: '02',
    title: 'Sanitize',
    microSpec: 'Ozone & UV-C · Zero Wax',
  },
  {
    id: 'load',
    number: '03',
    title: 'Load',
    microSpec: 'Wire Hopper · Glass Front',
  },
  {
    id: 'extract',
    number: '04',
    title: 'Extract',
    microSpec: '14s Press · Twin Peel Bins',
  },
  {
    id: 'serve',
    number: '05',
    title: 'Serve',
    microSpec: 'Sealed Cup + Almond Box',
  },
];

interface StageArtworkProps {
  status: RitualStageStatus;
  reducedMotion: boolean;
}

/**
 * Stage 01 — Procure: Architectural meridian harvest arc & ventilated orchard cold crate
 */
const ProcureLineArt: React.FC<StageArtworkProps> = ({ status, reducedMotion }) => {
  const isLit = status !== 'upcoming';
  const isActive = status === 'active' && !reducedMotion;

  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full h-[185px] sm:h-[205px] overflow-visible"
      fill="none"
      role="img"
      aria-label="Line art illustration of Valencia oranges arriving from global orchards into a 4 degree cold-chain crate"
    >
      {/* Subtle sun/meridian horizon arc */}
      <motion.path
        d="M34 84 A76 76 0 0 1 186 84"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        strokeOpacity={isLit ? 0.35 : 0.16}
        initial={{ pathLength: 0.4 }}
        animate={{ pathLength: isLit ? 1 : 0.4 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
      <path
        d="M110 24 L110 38 M152 38 L144 48 M68 38 L76 48"
        stroke="#F47B16"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity={isLit ? 0.75 : 0.25}
      />

      {/* Animated geodesic route dropping a fresh Valencia orange into crate */}
      <motion.path
        d="M46 56 Q110 18 110 92"
        stroke="#F47B16"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="3 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: isLit ? 1 : 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
      />

      {/* Descending hero Valencia orange */}
      <motion.g
        animate={
          isActive
            ? { y: [0, 14, 0], scale: [1, 1.04, 1] }
            : { y: isLit ? 8 : 0, scale: 1 }
        }
        transition={{ duration: 2.2, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
      >
        <circle
          cx="110"
          cy="78"
          r="19"
          fill="#F47B16"
          fillOpacity={isLit ? 0.18 : 0.04}
          stroke={isLit ? '#F47B16' : 'currentColor'}
          strokeWidth="1.9"
        />
        {/* Stem & leaf */}
        <path
          d="M110 59 C110 53 116 49 123 50 C121 56 116 59 110 59 Z"
          stroke={isLit ? '#F47B16' : 'currentColor'}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="104" cy="73" r="1.4" fill="currentColor" fillOpacity="0.4" />
        <circle cx="116" cy="75" r="1.4" fill="currentColor" fillOpacity="0.4" />
      </motion.g>

      {/* Resting Valencia oranges nestled in crate */}
      <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="76" cy="116" r="16" fill="#F47B16" fillOpacity={isLit ? 0.12 : 0} />
        <circle cx="110" cy="116" r="16" fill="#F47B16" fillOpacity={isLit ? 0.12 : 0} />
        <circle cx="144" cy="116" r="16" fill="#F47B16" fillOpacity={isLit ? 0.12 : 0} />
        {/* Tiny calyx stars */}
        <path d="M74 106 L78 108 M78 106 L74 108" strokeWidth="1.2" />
        <path d="M142 106 L146 108 M146 106 L142 108" strokeWidth="1.2" />

        {/* Architectural ventilated cold-chain crate */}
        <rect x="44" y="122" width="132" height="58" rx="6" fill="var(--bg-surface)" fillOpacity="0.88" />
        <line x1="44" y1="138" x2="176" y2="138" strokeWidth="1.5" />
        <line x1="44" y1="158" x2="176" y2="158" strokeWidth="1.5" />
        {/* Side slats & corner joints */}
        <line x1="68" y1="122" x2="68" y2="180" strokeWidth="1.3" strokeOpacity="0.55" />
        <line x1="152" y1="122" x2="152" y2="180" strokeWidth="1.3" strokeOpacity="0.55" />
      </g>

      {/* Minimal 4°C cold-chain stamp */}
      <text
        x="110"
        y="152"
        textAnchor="middle"
        className={isLit ? 'fill-[#1E5AA8] dark:fill-[#4D94FF]' : 'fill-current opacity-45'}
        fontSize="10"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        4°C · GRADE A
      </text>
    </svg>
  );
};

/**
 * Stage 02 — Sanitize: Overhead ozone spray bar, UV-C hygiene arcs, and rotating wash chamber
 */
const SanitizeLineArt: React.FC<StageArtworkProps> = ({ status, reducedMotion }) => {
  const isLit = status !== 'upcoming';
  const isActive = status === 'active' && !reducedMotion;

  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full h-[185px] sm:h-[205px] overflow-visible"
      fill="none"
      role="img"
      aria-label="Line art illustration of Valencia oranges washed in an ozone and UV-C sanitation chamber"
    >
      {/* Overhead stainless spray manifold */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M54 34 L166 34" />
        <rect x="70" y="34" width="80" height="10" rx="4" />
        {/* 3 precision spray nozzles */}
        <path d="M84 44 L84 51 M110 44 L110 51 M136 44 L136 51" />
      </g>

      {/* Animated cobalt ozone mist spray streams */}
      <motion.g
        className="stroke-[#1E5AA8] dark:stroke-[#4D94FF]"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 6"
        animate={
          isActive
            ? { strokeDashoffset: [0, -20], opacity: [0.45, 0.95, 0.45] }
            : { strokeDashoffset: 0, opacity: isLit ? 0.78 : 0.2 }
        }
        transition={{ duration: 1.3, repeat: isActive ? Infinity : 0, ease: 'linear' }}
      >
        <path d="M84 54 L68 96" />
        <path d="M84 54 L84 100" />
        <path d="M110 54 L102 98" />
        <path d="M110 54 L118 98" />
        <path d="M136 54 L136 100" />
        <path d="M136 54 L152 96" />
      </motion.g>

      {/* Rising ozone bubbles */}
      {[
        { cx: 66, cy: 112, r: 3.5, delay: 0 },
        { cx: 110, cy: 96, r: 4, delay: 0.35 },
        { cx: 154, cy: 110, r: 3.5, delay: 0.7 },
      ].map((b, i) => (
        <motion.circle
          key={i}
          cx={b.cx}
          cy={b.cy}
          r={b.r}
          stroke="#4D94FF"
          strokeWidth="1.4"
          animate={
            isActive
              ? { y: [8, -14, 8], opacity: [0.25, 0.95, 0.25] }
              : { y: 0, opacity: isLit ? 0.65 : 0.18 }
          }
          transition={{
            duration: 1.8,
            delay: b.delay,
            repeat: isActive ? Infinity : 0,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Three oranges undergoing gentle wash rotation (centered locally so pivot never drifts) */}
      {[
        { cx: 78, cy: 132 },
        { cx: 110, cy: 126 },
        { cx: 142, cy: 132 },
      ].map((o, idx) => (
        <g key={idx} transform={`translate(${o.cx} ${o.cy})`}>
          <motion.g
            animate={isActive ? { rotate: [0, 360] } : { rotate: 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{
              duration: 5.5,
              repeat: isActive ? Infinity : 0,
              ease: 'linear',
            }}
          >
            <circle
              cx="0"
              cy="0"
              r="16"
              fill="#F47B16"
              fillOpacity={isLit ? 0.18 : 0.04}
              stroke={isLit ? '#F47B16' : 'currentColor'}
              strokeWidth="1.8"
            />
            <path
              d="M-4 -8 Q0 -11 4 -8"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity="0.6"
            />
          </motion.g>
        </g>
      ))}

      {/* Perforated stainless wash tray & basin */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 128 L44 166 C44 174 50 178 58 178 L162 178 C170 178 176 174 176 166 L176 128" />
        <line x1="54" y1="154" x2="166" y2="154" strokeWidth="1.3" strokeDasharray="5 4" />
        {/* Water ripple line */}
        <path
          d="M58 166 Q72 162 86 166 T114 166 T142 166 T162 166"
          className="stroke-[#1E5AA8] dark:stroke-[#4D94FF]"
          strokeWidth="1.5"
          strokeOpacity={isLit ? 0.85 : 0.25}
        />
      </g>

      {/* Crisp 4-point UV sparkle accents */}
      <g transform="translate(55 87)">
        <motion.path
          d="M-3 -3 L0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 Z"
          fill="#FF861F"
          animate={isActive ? { scale: [0.7, 1.15, 0.7], opacity: [0.4, 1, 0.4] } : { opacity: isLit ? 0.85 : 0.15 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 1.6, repeat: isActive ? Infinity : 0 }}
        />
      </g>
      <g transform="translate(166.5 80.5)">
        <motion.path
          d="M-2.5 -2.5 L0 -8.5 L2.5 -2.5 L8.5 0 L2.5 2.5 L0 8.5 L-2.5 2.5 L-8.5 0 Z"
          fill="#4D94FF"
          animate={isActive ? { scale: [0.75, 1.15, 0.75], opacity: [0.35, 1, 0.35] } : { opacity: isLit ? 0.85 : 0.15 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 1.6, delay: 0.4, repeat: isActive ? Infinity : 0 }}
        />
      </g>
    </svg>
  );
};

/**
 * Stage 03 — Load (Faithful to attached reference machine):
 * Top wire-mesh hopper basket loaded with oranges + angled guide rail + left helical wire chute
 * feeding whole oranges into the clear glass-front pressing cabinet.
 */
const LoadMachineLineArt: React.FC<StageArtworkProps> = ({ status, reducedMotion }) => {
  const isLit = status !== 'upcoming';
  const isActive = status === 'active' && !reducedMotion;

  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full h-[185px] sm:h-[205px] overflow-visible"
      fill="none"
      role="img"
      aria-label="Technical line art of whole Valencia oranges rolling down the top wire-mesh hopper basket and helical feed chute into the clear-front juicer"
    >
      {/* Oranges stacked inside top wire-mesh hopper basket */}
      <g stroke="currentColor" strokeWidth="1.6">
        <circle cx="72" cy="40" r="13.5" fill="#F47B16" fillOpacity={isLit ? 0.12 : 0.02} />
        <circle cx="99" cy="36" r="14" fill="#F47B16" fillOpacity={isLit ? 0.16 : 0.02} />
        <circle cx="127" cy="38" r="13.5" fill="#F47B16" fillOpacity={isLit ? 0.14 : 0.02} />
        <circle cx="152" cy="44" r="13" fill="#F47B16" fillOpacity={isLit ? 0.12 : 0.02} />
        <circle cx="84" cy="59" r="13" fill="#F47B16" fillOpacity={isLit ? 0.18 : 0.02} />
        <circle cx="114" cy="58" r="13.5" fill="#F47B16" fillOpacity={isLit ? 0.2 : 0.02} />
        <circle cx="143" cy="60" r="13" fill="#F47B16" fillOpacity={isLit ? 0.15 : 0.02} />
      </g>

      {/* Animated hero orange rolling down inclined wire rail & dropping into left helical chute */}
      <motion.g
        animate={
          isActive
            ? {
                x: [48, 22, 0, -4, 4],
                y: [-16, -8, 0, 26, 46],
                opacity: [0.95, 1, 1, 1, 0.2],
              }
            : { x: 0, y: 8, opacity: isLit ? 1 : 0.4 }
        }
        transition={{
          duration: 2.3,
          repeat: isActive ? Infinity : 0,
          ease: 'easeInOut',
        }}
      >
        <circle
          cx="73"
          cy="68"
          r="12.5"
          fill="#F47B16"
          fillOpacity={isLit ? 0.42 : 0.1}
          stroke="#F47B16"
          strokeWidth="2"
        />
        <path d="M71 61 L75 63 M75 61 L71 63" stroke="#FFFFFF" strokeWidth="1.2" />
      </motion.g>

      {/* Top Wire-Mesh Feed Basket (exact reference geometry: vertical rods + angled chute rail) */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="48" y="34" width="124" height="44" rx="4" />
        {/* Vertical wire bars */}
        {[66, 84, 102, 120, 138, 156].map((x) => (
          <line key={x} x1={x} y1="34" x2={x} y2="78" strokeWidth="1.15" strokeOpacity="0.65" />
        ))}
        {/* Horizontal mid wire bar */}
        <line x1="48" y1="56" x2="172" y2="56" strokeWidth="1.25" />
        {/* Iconic angled feed guide rail extending right */}
        <path
          d="M54 74 L178 44 C182 43 183 47 179 49 L58 80"
          strokeWidth="1.75"
        />
      </g>

      {/* Clear Glass-Front Juicer Upper Cabinet (matching reference machine) */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer machine cabinet top & sides */}
        <path d="M46 82 L174 82 L174 184 L46 184 Z" />
        {/* Side cooling vents (left flank detail from reference) */}
        <path
          d="M38 88 L46 84 L46 182 L38 178 Z"
          strokeWidth="1.4"
        />
        <path d="M40 100 L44 102 M40 108 L44 110 M40 116 L44 118 M40 124 L44 126" strokeWidth="1.1" />
        {/* Transparent front acrylic door frame */}
        <rect x="52" y="88" width="116" height="90" rx="5" strokeWidth="1.4" />
        {/* Diagonal glass reflection lines */}
        <line x1="146" y1="96" x2="162" y2="118" stroke="#4D94FF" strokeWidth="1.2" strokeOpacity="0.55" />
        <line x1="154" y1="96" x2="164" y2="110" stroke="#4D94FF" strokeWidth="1" strokeOpacity="0.4" />

        {/* Left curved helical wire intake chute inside glass window */}
        <path
          d="M62 82 C62 102 72 114 86 116"
          strokeWidth="1.8"
          stroke={isLit ? '#F47B16' : 'currentColor'}
        />
        <path
          d="M84 82 C84 94 90 102 98 106"
          strokeWidth="1.8"
          stroke={isLit ? '#F47B16' : 'currentColor'}
        />
        {/* Helical wire ribs across chute */}
        <path d="M64 90 Q74 96 86 88" strokeWidth="1.2" />
        <path d="M68 100 Q78 105 90 97" strokeWidth="1.2" />
        <path d="M74 109 Q84 113 94 105" strokeWidth="1.2" />

        {/* Upper pressing drums preview waiting inside glass cabinet */}
        <circle cx="92" cy="140" r="22" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="92" cy="140" r="6" strokeWidth="1.3" strokeOpacity="0.7" />
        <line x1="88" y1="144" x2="96" y2="136" strokeWidth="1.3" strokeOpacity="0.7" />

        <circle cx="136" cy="140" r="22" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="136" cy="140" r="6" strokeWidth="1.3" strokeOpacity="0.7" />
        <line x1="132" y1="144" x2="140" y2="136" strokeWidth="1.3" strokeOpacity="0.7" />

        {/* Central vertical blade wedge */}
        <path d="M108 156 L114 148 L120 156 L120 172 L108 172 Z" strokeWidth="1.3" strokeOpacity="0.65" />
      </g>
    </svg>
  );
};

/**
 * Stage 04 — Extract (Faithful to attached reference machine):
 * Twin rotating upper pressing drums with slotted screws, central blade wedge,
 * lower twin reaming cups, dual flanking peel bins catching squeezed halves,
 * strainer tray, central dispensing spout, and slotted base drip grate.
 */
const ExtractMachineLineArt: React.FC<StageArtworkProps> = ({ status, reducedMotion }) => {
  const isLit = status !== 'upcoming';
  const isActive = status === 'active' && !reducedMotion;

  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full h-[185px] sm:h-[205px] overflow-visible"
      fill="none"
      role="img"
      aria-label="Technical line art of the automatic orange juicer pressing Valencia halves between rotating drums while pouring fresh juice from the central spout and dropping peels into twin side bins"
    >
      {/* Left & Right Flanking Peel Bins (exact reference layout) */}
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* Left peel bin */}
        <path d="M16 126 L56 126 L50 184 C49 188 46 190 42 190 L30 190 C26 190 23 188 22 184 Z" />
        <rect x="13" y="120" width="46" height="6" rx="3" />
        {/* Right peel bin */}
        <path d="M164 126 L204 126 L198 184 C197 188 194 190 190 190 L178 190 C174 190 171 188 170 184 Z" />
        <rect x="161" y="120" width="46" height="6" rx="3" />
      </g>

      {/* Animated spent peel halves dropping cleanly into left & right bins */}
      <motion.path
        d="M52 104 A9 9 0 0 1 38 112 Z"
        fill="#F47B16"
        fillOpacity={isLit ? 0.25 : 0.05}
        stroke={isLit ? '#F47B16' : 'currentColor'}
        strokeWidth="1.5"
        animate={isActive ? { x: [12, -8], y: [-6, 30], opacity: [0, 1, 0] } : { opacity: isLit ? 0.7 : 0.15 }}
        transition={{ duration: 1.9, repeat: isActive ? Infinity : 0, ease: 'easeIn' }}
      />
      <motion.path
        d="M168 104 A9 9 0 0 0 182 112 Z"
        fill="#F47B16"
        fillOpacity={isLit ? 0.25 : 0.05}
        stroke={isLit ? '#F47B16' : 'currentColor'}
        strokeWidth="1.5"
        animate={isActive ? { x: [-12, 8], y: [-6, 30], opacity: [0, 1, 0] } : { opacity: isLit ? 0.7 : 0.15 }}
        transition={{ duration: 1.9, delay: 0.2, repeat: isActive ? Infinity : 0, ease: 'easeIn' }}
      />

      {/* Main Juicer Transparent Chamber */}
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="52" y="20" width="116" height="114" rx="6" />
        {/* Top brand badge plate from reference */}
        <rect x="96" y="26" width="28" height="10" rx="2" strokeWidth="1.2" />

        {/* Left Upper Pressing Drum (counter-rotating clockwise dead-center in place) */}
        <g transform="translate(88 64)">
          <motion.g
            animate={isActive ? { rotate: [0, 360] } : { rotate: 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ duration: 3.4, repeat: isActive ? Infinity : 0, ease: 'linear' }}
          >
            <circle cx="0" cy="0" r="22" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="15" strokeWidth="1.1" strokeOpacity="0.45" />
            <circle cx="0" cy="0" r="6" strokeWidth="1.4" />
            <line x1="-4" y1="4" x2="4" y2="-4" strokeWidth="1.5" />
            {/* Drum pocket notches */}
            <path d="M0 -22 L0 -17 M22 0 L17 0 M0 22 L0 17 M-22 0 L-17 0" strokeWidth="1.3" />
          </motion.g>
        </g>

        {/* Right Upper Pressing Drum (counter-rotating counter-clockwise dead-center in place) */}
        <g transform="translate(132 64)">
          <motion.g
            animate={isActive ? { rotate: [0, -360] } : { rotate: 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ duration: 3.4, repeat: isActive ? Infinity : 0, ease: 'linear' }}
          >
            <circle cx="0" cy="0" r="22" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="15" strokeWidth="1.1" strokeOpacity="0.45" />
            <circle cx="0" cy="0" r="6" strokeWidth="1.4" />
            <line x1="-4" y1="-4" x2="4" y2="4" strokeWidth="1.5" />
            <path d="M0 -22 L0 -17 M22 0 L17 0 M0 22 L0 17 M-22 0 L-17 0" strokeWidth="1.3" />
          </motion.g>
        </g>

        {/* Central slicing blade housing */}
        <path d="M104 82 L110 73 L116 82 L116 102 L104 102 Z" strokeWidth="1.5" />

        {/* Lower twin reaming cup rollers with orange halves */}
        <g strokeWidth="1.5">
          <circle cx="84" cy="102" r="10" fill="#F47B16" fillOpacity={isLit ? 0.22 : 0.03} />
          <circle cx="84" cy="102" r="3.5" />
          <path d="M68 100 A10 10 0 0 0 76 112" stroke="#F47B16" strokeWidth="1.6" />

          <circle cx="136" cy="102" r="10" fill="#F47B16" fillOpacity={isLit ? 0.22 : 0.03} />
          <circle cx="136" cy="102" r="3.5" />
          <path d="M152 100 A10 10 0 0 1 144 112" stroke="#F47B16" strokeWidth="1.6" />
        </g>

        {/* Strainer filter tray + drawer handle */}
        <path d="M62 122 L158 122 L154 134 L66 134 Z" strokeWidth="1.6" />
        <line x1="92" y1="128" x2="128" y2="128" strokeWidth="1.4" />

        {/* Central dispensing spout */}
        <path d="M103 134 L117 134 L114 146 L106 146 Z" strokeWidth="1.6" />

        {/* Slotted base drip grate pedestal (exact reference detail) */}
        <path d="M84 178 L136 178 L142 190 L78 190 Z" strokeWidth="1.6" />
        <path d="M94 182 L126 182 M91 186 L129 186" strokeWidth="1.1" strokeOpacity="0.65" />
        {/* Pedestal feet */}
        <line x1="84" y1="190" x2="84" y2="196" strokeWidth="1.8" />
        <line x1="136" y1="190" x2="136" y2="196" strokeWidth="1.8" />
      </g>

      {/* Luminous Animated Cold-Pressed Juice Stream from Central Spout */}
      <motion.line
        x1="110"
        y1="147"
        x2="110"
        y2="177"
        stroke="#F47B16"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray="8 6"
        animate={
          isActive
            ? { strokeDashoffset: [0, -28], opacity: [0.8, 1, 0.8] }
            : { strokeDashoffset: 0, opacity: isLit ? 0.9 : 0.15 }
        }
        transition={{ duration: 0.75, repeat: isActive ? Infinity : 0, ease: 'linear' }}
      />

      {/* Catching cup silhouette on drip grate */}
      <path
        d="M96 158 L124 158 L121 178 L99 178 Z"
        fill="#F47B16"
        fillOpacity={isLit ? 0.3 : 0.04}
        stroke={isLit ? '#F47B16' : 'currentColor'}
        strokeWidth="1.6"
      />
    </svg>
  );
};

/**
 * Stage 05 — Serve: Sealed Crystal Dome Cup + Polygonal Quarter-Orange Almond Box
 */
const ServeLineArt: React.FC<StageArtworkProps> = ({ status, reducedMotion }) => {
  const isLit = status !== 'upcoming';
  const isActive = status === 'active' && !reducedMotion;

  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full h-[185px] sm:h-[205px] overflow-visible"
      fill="none"
      role="img"
      aria-label="Line art illustration of a sealed crystal Citraaha cup beside the polygonal quarter-orange box of roasted almonds"
    >
      {/* Subtle ground line */}
      <line
        x1="28"
        y1="178"
        x2="192"
        y2="178"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Sealed Crystal Dome Lid descending gently to lock */}
      <motion.g
        animate={isActive ? { y: [-6, 0, -6] } : { y: 0 }}
        transition={{ duration: 2.4, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
      >
        <path
          d="M52 74 C55 48 69 38 86 38 C103 38 117 48 120 74"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <ellipse cx="86" cy="74" rx="36" ry="6.5" stroke="currentColor" strokeWidth="1.7" />
        {/* Tamper-evident orange seal strip */}
        <path
          d="M50 75 Q86 82 122 75"
          stroke="#F47B16"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Crystal Cup Body */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M53 76 L119 76 L110 170 C109 175 99 178 86 178 C73 178 63 175 62 170 Z" />
      </g>

      {/* Animated Valencia Orange Juice Fill inside Cup */}
      <motion.path
        d="M57 90 L115 90 L108 168 C107 172 98 175 86 175 C74 175 65 172 64 168 Z"
        fill="#F47B16"
        initial={{ fillOpacity: 0.08 }}
        animate={{
          fillOpacity: isActive ? [0.22, 0.42, 0.22] : isLit ? 0.34 : 0.06,
        }}
        transition={{ duration: 2.2, repeat: isActive ? Infinity : 0, ease: 'easeInOut' }}
      />
      <ellipse
        cx="86"
        cy="90"
        rx="29"
        ry="4.5"
        stroke="#F47B16"
        strokeWidth="1.4"
        fill="#FF9E2C"
        fillOpacity={isLit ? 0.4 : 0.06}
      />

      {/* Minimalist Citraaha ":" colon mark on cup front */}
      <circle cx="86" cy="126" r="3" fill={isLit ? '#FFFFFF' : 'currentColor'} fillOpacity="0.9" />
      <circle cx="86" cy="136" r="3" fill={isLit ? '#FFFFFF' : 'currentColor'} fillOpacity="0.9" />

      {/* Polygonal Quarter-Cut Orange-Wedge Almond Box */}
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Back cavity */}
        <polygon
          points="126,124 172,108 194,134 150,150"
          fill="#F47B16"
          fillOpacity={isLit ? 0.1 : 0.02}
        />
        {/* Roasted almonds tucked inside */}
        <ellipse cx="152" cy="126" rx="7.5" ry="4.2" transform="rotate(-18 152 126)" fill="#F47B16" fillOpacity={isLit ? 0.32 : 0.08} />
        <ellipse cx="168" cy="124" rx="7.5" ry="4.2" transform="rotate(14 168 124)" fill="#F47B16" fillOpacity={isLit ? 0.32 : 0.08} />
        <ellipse cx="162" cy="134" rx="7.5" ry="4.2" transform="rotate(-12 162 134)" fill="#F47B16" fillOpacity={isLit ? 0.32 : 0.08} />

        {/* Front quarter-orange wedge facade */}
        <path
          d="M124 125 L152 150 L194 135 C190 162 172 177 150 177 C132 177 124 155 124 125 Z"
          fill="var(--bg-surface)"
          fillOpacity="0.92"
          stroke={isLit ? '#F47B16' : 'currentColor'}
          strokeWidth="1.8"
        />
        <line x1="152" y1="150" x2="150" y2="177" stroke={isLit ? '#F47B16' : 'currentColor'} strokeWidth="1.2" strokeOpacity="0.6" />
      </g>

      {/* Delight sparkle above serving pair */}
      <g transform="translate(161 81)">
        <motion.path
          d="M-3 -3 L0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 Z"
          fill="#F47B16"
          animate={isActive ? { scale: [0.7, 1.2, 0.7], opacity: [0.4, 1, 0.4] } : { opacity: isLit ? 0.85 : 0.15 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          transition={{ duration: 1.7, repeat: isActive ? Infinity : 0 }}
        />
      </g>
    </svg>
  );
};

const STAGE_ARTWORKS = [
  ProcureLineArt,
  SanitizeLineArt,
  LoadMachineLineArt,
  ExtractMachineLineArt,
  ServeLineArt,
];

export const RitualFlowSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setActiveIndex(STAGES.length - 1);
      setIsPlaying(false);
    }
  }, []);

  // Begin progressive 01 -> 05 animation smoothly when section enters viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Progressive automatic stage flow (01 -> 02 -> 03 -> 04 -> 05)
  useEffect(() => {
    if (!inView || !isPlaying || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [inView, isPlaying, reducedMotion]);

  const progress = computeRitualStageStates(activeIndex, STAGES.length);

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(false);
  };

  const handleReplay = () => {
    setActiveIndex(0);
    setIsPlaying(true);
  };

  return (
    <section
      id="ritual"
      ref={sectionRef}
      className="scroll-mt-24 relative py-20 sm:py-28 px-4 sm:px-6 lg:px-10 mesh-gradient-glass-stage transition-colors duration-300 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/3 w-96 h-96 rounded-full bg-[#F47B16]/8 dark:bg-[#FF861F]/10 blur-3xl animate-drift-slow"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto">
        {/* Lean Editorial Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono-tech text-xs text-[#1E5AA8] dark:text-[#4D94FF] mb-2">
              02. Five-Stage Live Process
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] text-[#0D253F] dark:text-[#F8FAFC]">
              Every Second in Plain Sight.
            </h2>
          </div>

          {/* Minimal Progressive Flow Playback Controls */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="font-mono-tech text-xs text-[#3B536E] dark:text-[#B8D0EB] mr-1 tabular-nums">
              {STAGES[activeIndex].number} / 05 · {STAGES[activeIndex].title}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause progressive flow' : 'Play progressive flow'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#0D253F]/12 dark:border-white/14 bg-white/70 dark:bg-[#0D2036]/80 text-[#0D253F] dark:text-[#F8FAFC] hover:border-[#F47B16] transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay five-stage flow from Procure"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#0D253F]/12 dark:border-white/14 bg-white/70 dark:bg-[#0D2036]/80 text-[#0D253F] dark:text-[#F8FAFC] hover:border-[#F47B16] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* Full-Width Unified Progressive 5-Stage Line-Art Flow (No Slider) */}
        <div
          data-testid="ritual-progressive-flow"
          className="relative rounded-3xl liquid-glass overflow-hidden"
        >
          {/* Continuous Full-Width Progressive Conduit Bar (Desktop) */}
          <div className="hidden lg:block relative px-[10%] pt-7 pb-2">
            <div className="relative h-[2px] w-full bg-[#0D253F]/12 dark:bg-white/14 rounded-full">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#F47B16] via-[#FF861F] to-[#1E5AA8]"
                animate={{ width: `${progress.conduitPercent}%` }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Stage Nodes Positioned Exactly Above Each Column */}
            <div className="relative -mt-[11px] flex items-center justify-between">
              {STAGES.map((stage, idx) => {
                const status = progress.stages[idx];
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    aria-label={`Focus stage ${stage.number}: ${stage.title}`}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B16] ${
                      status === 'active'
                        ? 'bg-[#F47B16] border-[#F47B16] scale-125 shadow-[0_0_16px_rgba(244,123,22,0.55)]'
                        : status === 'completed'
                          ? 'bg-[#F47B16] border-[#F47B16]'
                          : 'bg-white dark:bg-[#0D2036] border-[#0D253F]/25 dark:border-white/25'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5-Stage Continuous Horizontal Architectural Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#0D253F]/10 dark:divide-white/10">
            {STAGES.map((stage, idx) => {
              const status = progress.stages[idx];
              const Artwork = STAGE_ARTWORKS[idx];
              const isActive = status === 'active';
              const isUpcoming = status === 'upcoming';

              return (
                <button
                  key={stage.id}
                  type="button"
                  data-testid={`ritual-stage-${stage.id}`}
                  data-stage-status={status}
                  onClick={() => handleSelectStage(idx)}
                  className={`group relative text-left px-5 py-6 lg:py-7 flex flex-col justify-between transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F47B16] ${
                    isActive
                      ? 'bg-[#F47B16]/[0.06] dark:bg-[#FF861F]/[0.09]'
                      : 'hover:bg-[#0D253F]/[0.025] dark:hover:bg-white/[0.03]'
                  }`}
                >
                  {/* Soft ambient citrus glow under active stage line art */}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 top-8 h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,22,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,134,31,0.22),transparent_70%)]"
                    />
                  )}

                  {/* Line-Art Stage Illustration */}
                  <div
                    className={`relative z-10 text-[#0D253F] dark:text-[#E2ECF7] transition-opacity duration-500 ${
                      isUpcoming ? 'opacity-45 group-hover:opacity-80' : 'opacity-100'
                    }`}
                  >
                    <Artwork status={status} reducedMotion={reducedMotion} />
                  </div>

                  {/* Minimalist Stage Label + Micro-Spec */}
                  <div className="relative z-10 mt-4 pt-3.5 border-t border-[#0D253F]/8 dark:border-white/10">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-mono-tech text-[11px] font-bold tracking-wider ${
                          isUpcoming
                            ? 'text-[#3B536E]/60 dark:text-[#B8D0EB]/50'
                            : 'text-[#F47B16] dark:text-[#FF861F]'
                        }`}
                      >
                        {stage.number}
                      </span>
                      {idx < STAGES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`hidden lg:inline font-mono-tech text-xs transition-colors ${
                            status === 'completed'
                              ? 'text-[#F47B16] dark:text-[#FF861F]'
                              : 'text-[#0D253F]/25 dark:text-white/25'
                          }`}
                        >
                          →
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-extrabold text-xl text-[#0D253F] dark:text-[#F8FAFC] leading-tight">
                      {stage.title}
                    </h3>
                    <p className="mt-1 font-mono-tech text-[11px] text-[#3B536E] dark:text-[#B8D0EB] whitespace-nowrap truncate">
                      {stage.microSpec}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
