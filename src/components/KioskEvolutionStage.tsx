import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CITRAAHA_ICON_SVG } from '../data/citraahaLogoSvg';
import { extractSvgElementsFor2D } from '../utils/svgLogoGeometry';
import { type KioskMorphState } from '../utils/scrollytelling';
import { resolveAssetUrl } from '../utils/assetUrl';

export const KIOSK_CONCEPT_DESIGN_URL = resolveAssetUrl(
  'assets/aistudio/Firefly_Gemini_Flash_Improve_it_with_MDF_material_and_jute_cloth_for_outer_decoration_replace_centre_box_w_381958_397cb548.png',
);

export const KIOSK_REALITY_PHOTO_URL = resolveAssetUrl(
  'assets/aistudio/IMG_0750_copy_318ff414.jpg',
);

interface KioskEvolutionStageProps {
  morphState: KioskMorphState;
  isDark: boolean;
}

/**
 * Exact outer teardrop silhouette extracted mathematically from the official
 * Citraaha icon SVG (viewBox 0 0 63.82 91.07; apex at 31.91,0; lower circle cx=31.91 cy=59.17 r=31.91).
 */
const OUTER_DROP_PATH = 'M 31.91 0 L 58.78 41.96 A 31.91 31.91 0 1 1 5.04 41.96 Z';

/**
 * Inner architectural hollow aperture (MDF + jute shell wall offset inward by ~6.4 logo units).
 */
const INNER_ARCH_PATH = 'M 31.91 10.6 L 53.61 45.78 A 25.5 25.5 0 1 1 10.21 45.78 Z';

/**
 * Recessed golden LED halo trace hugging the inner arch lip.
 */
const LED_HALO_PATH = 'M 31.91 12.1 L 52.35 46.2 A 24.1 24.1 0 1 1 11.47 46.2 Z';

export const KioskEvolutionStage: React.FC<KioskEvolutionStageProps> = ({
  morphState,
  isDark,
}) => {
  const logoPaths = useMemo(
    () =>
      extractSvgElementsFor2D(CITRAAHA_ICON_SVG)
        .elements.filter((el) => el.tag === 'path' && Boolean(el.attrs.d))
        .map((el) => el.attrs.d),
    [],
  );

  const blueprintStroke = isDark ? '#4D94FF' : '#1E5AA8';
  const blueprintMuted = isDark ? 'rgba(77, 148, 255, 0.34)' : 'rgba(30, 90, 168, 0.28)';
  const gridColor = isDark ? 'rgba(77, 148, 255, 0.09)' : 'rgba(30, 90, 168, 0.07)';
  const accentOrange = isDark ? '#FF861F' : '#F47B16';

  return (
    <div
      data-testid="kiosk-evolution-stage"
      data-stage={morphState.stage}
      className="relative w-full h-[430px] sm:h-[500px] lg:h-[520px] rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-[#071321] border border-[#0D253F]/8 dark:border-white/10 select-none"
    >
      {/* Subtle Architectural Blueprint Drafting Grid (visible on Stages 01 & 02) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{
          opacity: Math.max(morphState.logoOpacity, morphState.wireframeOpacity),
          backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />

      {/* STAGE 01: Official Citraaha Icon Logo (Origin Geometry) */}
      <div
        data-testid="kiosk-stage-logo"
        aria-hidden={morphState.logoOpacity < 0.05}
        className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out"
        style={{
          opacity: morphState.logoOpacity,
          pointerEvents: morphState.logoOpacity > 0.5 ? 'auto' : 'none',
        }}
      >
        <svg
          viewBox="0 0 560 460"
          className="w-full h-full max-w-[540px]"
          role="img"
          aria-label="Step 1: Official Citraaha icon logo showing the teardrop silhouette that inspires the kiosk architecture"
        >
          {/* Center architectural axis & lower-cradle geometry guide */}
          <line
            x1="280"
            y1="16"
            x2="280"
            y2="444"
            stroke={blueprintMuted}
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <line
            x1="96"
            y1="270.7"
            x2="464"
            y2="270.7"
            stroke={blueprintMuted}
            strokeWidth="1"
            strokeDasharray="4 5"
          />
          <circle
            cx="280"
            cy="270.7"
            r="127.6"
            fill="none"
            stroke={blueprintMuted}
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          {/* Official Citraaha Icon SVG Paths scaled 4x and centered */}
          <g transform="translate(152.36 34) scale(4)">
            {logoPaths.map((d, idx) => (
              <path key={idx} d={d} fill={accentOrange} />
            ))}

            {/* Animated dotted extraction halo around ONLY the outer drop silhouette */}
            <motion.path
              d={OUTER_DROP_PATH}
              fill="none"
              stroke={blueprintStroke}
              strokeWidth="0.65"
              strokeDasharray="2.4 2.2"
              animate={{ strokeDashoffset: [0, -18.4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            />
          </g>

          {/* Clean architectural annotations */}
          <g fontFamily="Space Mono, monospace" fontSize="10" fontWeight="700">
            <circle cx="280" cy="34" r="3.5" fill={blueprintStroke} />
            <line x1="280" y1="34" x2="364" y2="34" stroke={blueprintStroke} strokeWidth="1" />
            <text x="370" y="37" fill={blueprintStroke}>
              APEX · DROP ORIGIN
            </text>

            <line x1="408" y1="270.7" x2="452" y2="270.7" stroke={blueprintStroke} strokeWidth="1" />
            <text x="412" y="261" fill={blueprintStroke}>
              OUTER PROFILE
            </text>

            <text
              x="280"
              y="436"
              textAnchor="middle"
              fill={isDark ? '#B8D0EB' : '#3B536E'}
              fontSize="10.5"
            >
              OFFICIAL CITRAAHA MARK · OUTER DROP BOUNDARY
            </text>
          </g>
        </svg>
      </div>

      {/* STAGE 02: Extracted Outer Drop Structure as 3D Architectural Wireframe */}
      <div
        data-testid="kiosk-stage-wireframe"
        aria-hidden={morphState.wireframeOpacity < 0.05}
        className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 ease-out"
        style={{
          opacity: morphState.wireframeOpacity,
          pointerEvents: morphState.wireframeOpacity > 0.5 ? 'auto' : 'none',
        }}
      >
        <svg
          viewBox="0 0 560 460"
          className="w-full h-full max-w-[540px]"
          role="img"
          aria-label="Step 2: Architectural wireframe extracted from the outer teardrop contour of the Citraaha logo, showing MDF ribs, plinth base, hanging sign, and central juicer"
        >
          {/* Subtle floor perspective base plane */}
          <polygon
            points="118,412 414,412 454,394 160,394"
            fill={isDark ? 'rgba(77,148,255,0.06)' : 'rgba(30,90,168,0.05)'}
            stroke={blueprintMuted}
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Faint ghost memory of original Citraaha inner dots (showing what was opened up into the kiosk aperture) */}
          <g transform="translate(136 34) scale(3.95)" opacity="0.14">
            {logoPaths.slice(2).map((d, idx) => (
              <path key={idx} d={d} fill={accentOrange} />
            ))}
          </g>

          {/* Isometric Extruded Rear Teardrop Shell (shifted +34px right, -8px up) */}
          <g transform="translate(170 26) scale(3.95)">
            <path
              d={OUTER_DROP_PATH}
              fill="none"
              stroke={blueprintStroke}
              strokeOpacity="0.48"
              strokeWidth="0.48"
              strokeDasharray="1.8 1.4"
            />
            <path
              d={INNER_ARCH_PATH}
              fill="none"
              stroke={blueprintStroke}
              strokeOpacity="0.32"
              strokeWidth="0.38"
            />
          </g>

          {/* Depth extrusion connecting struts (Front outer drop -> Rear outer drop) */}
          <g stroke={blueprintStroke} strokeWidth="1.25" strokeOpacity="0.65">
            {/* Apex ridge extrusion */}
            <line x1="262.0" y1="34.0" x2="296.0" y2="26.0" />
            {/* Right upper slope & equator depth lines */}
            <line x1="368.2" y1="199.7" x2="402.2" y2="191.7" />
            <line x1="388.1" y1="267.7" x2="422.1" y2="259.7" />
            <line x1="376.5" y1="327.0" x2="410.5" y2="319.0" />
          </g>

          {/* Rectangular MDF Base Plinth (cradling the lower teardrop curve, front + 3/4 right depth side) */}
          <g stroke={blueprintStroke} strokeWidth="1.5" fill="none">
            {/* Front plinth box */}
            <path d="M 140 326 L 140 404 L 384 404 L 384 326" />
            {/* Isometric right plinth side face */}
            <polygon
              points="384,326 418,314 418,392 384,404"
              fill={isDark ? 'rgba(77,148,255,0.08)' : 'rgba(30,90,168,0.06)'}
            />
            {/* Top plinth bevel line connecting outer curve to depth */}
            <line x1="384" y1="326" x2="418" y2="314" strokeDasharray="3 3" />
          </g>

          {/* Internal Wooden Rib Rungs along the inner left teardrop bevel wall (matching real MDF structure) */}
          <g stroke={accentOrange} strokeWidth="1.5" strokeOpacity="0.85">
            <line x1="244" y1="108" x2="275" y2="101" />
            <line x1="214" y1="158" x2="246" y2="151" />
            <line x1="186" y1="210" x2="218" y2="203" />
            <line x1="176" y1="266" x2="208" y2="259" />
          </g>

          {/* Interior Counter Slab, Hanging Citraaha Signboard & Central Automatic Juicer Wireframe */}
          <g stroke={blueprintStroke} fill="none">
            {/* Hanging Citraaha Signboard at upper peak */}
            <line x1="246" y1="104" x2="246" y2="128" strokeWidth="1.1" strokeDasharray="2 2" />
            <line x1="278" y1="104" x2="278" y2="128" strokeWidth="1.1" strokeDasharray="2 2" />
            <rect
              x="229"
              y="128"
              width="66"
              height="24"
              rx="2.5"
              strokeWidth="1.4"
              fill={isDark ? 'rgba(255,134,31,0.12)' : 'rgba(244,123,22,0.10)'}
            />
            <text
              x="262"
              y="143.5"
              textAnchor="middle"
              fill={accentOrange}
              fontFamily="Bricolage Grotesque, sans-serif"
              fontWeight="800"
              fontSize="11.5"
              stroke="none"
            >
              Citraaha:
            </text>

            {/* Horizontal service counter deck inside lower cradle */}
            <line x1="172" y1="296" x2="352" y2="296" strokeWidth="1.7" />
            <line x1="172" y1="302" x2="352" y2="302" strokeWidth="1" strokeOpacity="0.6" />
            {/* Under-counter cabinet divisions */}
            <line x1="228" y1="302" x2="228" y2="358" strokeWidth="1.1" strokeOpacity="0.65" />
            <line x1="296" y1="302" x2="296" y2="358" strokeWidth="1.1" strokeOpacity="0.65" />
            <line x1="228" y1="330" x2="296" y2="330" strokeWidth="1" strokeOpacity="0.55" />

            {/* Central Cold-Press Juicer Silhouette on Counter */}
            <rect
              x="234"
              y="226"
              width="56"
              height="70"
              rx="3"
              strokeWidth="1.5"
              fill={isDark ? 'rgba(77,148,255,0.08)' : 'rgba(30,90,168,0.06)'}
            />
            {/* Top wire-mesh orange hopper */}
            <rect x="237" y="206" width="50" height="20" rx="2" strokeWidth="1.2" strokeDasharray="3 2" />
            <circle cx="248" cy="216" r="4.5" stroke={accentOrange} strokeWidth="1.2" />
            <circle cx="262" cy="216" r="4.5" stroke={accentOrange} strokeWidth="1.2" />
            <circle cx="276" cy="216" r="4.5" stroke={accentOrange} strokeWidth="1.2" />
            {/* Twin pressing drums inside glass front */}
            <circle cx="250" cy="249" r="9.5" stroke={accentOrange} strokeWidth="1.35" />
            <circle cx="274" cy="249" r="9.5" stroke={accentOrange} strokeWidth="1.35" />
            <line x1="262" y1="264" x2="262" y2="282" stroke={accentOrange} strokeWidth="2" />
          </g>

          {/* Front Primary Extruded Teardrop Shell Wireframe (Derived 1:1 from Official Logo Outer Drop) */}
          <g transform="translate(136 34) scale(3.95)">
            {/* Primary outer drop contour */}
            <motion.path
              d={OUTER_DROP_PATH}
              fill="none"
              stroke={blueprintStroke}
              strokeWidth="0.72"
              strokeLinejoin="round"
              initial={{ pathLength: 0.2 }}
              animate={{ pathLength: Math.max(0.2, morphState.wireframeDrawProgress) }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Inner hollow teardrop arch */}
            <path
              d={INNER_ARCH_PATH}
              fill="none"
              stroke={blueprintStroke}
              strokeWidth="0.58"
              strokeLinejoin="round"
            />
            {/* Warm golden LED strip outline tracing inner teardrop rim */}
            <motion.path
              d={LED_HALO_PATH}
              fill="none"
              stroke={accentOrange}
              strokeWidth="0.45"
              strokeDasharray="2.2 1.8"
              animate={{ strokeDashoffset: [0, -16] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
            />
          </g>

          {/* Clean Blueprint Dimension Lines & Technical Labels */}
          <g fontFamily="Space Mono, monospace" fontSize="9.5" fontWeight="700">
            {/* Height Dimension Bar on Left */}
            <line x1="88" y1="34" x2="88" y2="404" stroke={blueprintMuted} strokeWidth="1" />
            <line x1="82" y1="34" x2="112" y2="34" stroke={blueprintMuted} strokeWidth="1" />
            <line x1="82" y1="404" x2="128" y2="404" stroke={blueprintMuted} strokeWidth="1" />
            <text
              x="76"
              y="224"
              fill={blueprintStroke}
              textAnchor="middle"
              transform="rotate(-90 76 224)"
            >
              2.4M TEARDROP SHELL
            </text>

            {/* Right Callouts */}
            <line x1="402" y1="192" x2="444" y2="192" stroke={blueprintStroke} strokeWidth="1" />
            <text x="448" y="195" fill={blueprintStroke}>
              MDF + JUTE
            </text>

            <line x1="418" y1="354" x2="444" y2="354" stroke={blueprintStroke} strokeWidth="1" />
            <text x="448" y="357" fill={blueprintStroke}>
              BASE PLINTH
            </text>

            <text
              x="280"
              y="438"
              textAnchor="middle"
              fill={isDark ? '#B8D0EB' : '#3B536E'}
              fontSize="10"
            >
              EXTRACTED OUTER DROP WIREFRAME · 3D PAVILION BLUEPRINT
            </text>
          </g>
        </svg>
      </div>

      {/* STAGE 03: Sharp Architectural Concept Design (Attached Render) */}
      <div
        data-testid="kiosk-stage-design"
        aria-hidden={morphState.designOpacity < 0.05}
        className="absolute inset-0 bg-[#120F0C] transition-opacity duration-500 ease-out"
        style={{
          opacity: morphState.designOpacity,
          pointerEvents: morphState.designOpacity > 0.5 ? 'auto' : 'none',
        }}
      >
        <img
          src={KIOSK_CONCEPT_DESIGN_URL}
          alt="Step 3: Sharp architectural concept design of the Citraaha MDF and woven-jute teardrop kiosk with warm LED halo and central orange juicer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071321]/75 via-[#071321]/20 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tech text-[#F8FAFC]">
          <span>MDF Frame · Woven Jute Skin · 2700K LED Halo</span>
          <span className="text-[#FFD89B]">SHARP DESIGN</span>
        </div>
      </div>

      {/* STAGE 04: Built Reality (Attached Real Photograph — 100% Uncropped Portrait Framing) */}
      <div
        data-testid="kiosk-stage-reality"
        aria-hidden={morphState.realityOpacity < 0.05}
        className="absolute inset-0 bg-[#141210] overflow-hidden transition-opacity duration-500 ease-out"
        style={{
          opacity: morphState.realityOpacity,
          pointerEvents: morphState.realityOpacity > 0.5 ? 'auto' : 'none',
        }}
      >
        {/* Subtle ambient color-matched backdrop so full vertical portrait fits without harsh bars */}
        <img
          src={KIOSK_REALITY_PHOTO_URL}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45 brightness-75"
        />
        {/* Crisp, 100% Uncropped Real Handcrafted Citraaha Kiosk Photograph */}
        <img
          src={KIOSK_REALITY_PHOTO_URL}
          alt="Step 4: Real built Citraaha woven-jute and MDF teardrop kiosk illuminated inside a stone lobby with live automatic orange juicer"
          className="relative z-10 h-full w-auto max-w-full mx-auto object-contain shadow-[0_0_48px_rgba(0,0,0,0.55)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#071321]/80 via-[#071321]/25 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-30 flex items-center justify-between text-[11px] font-mono-tech text-[#F8FAFC]">
          <span>Handcrafted Reality · Live in Hyderabad</span>
          <span className="text-[#FFD89B]">BUILT KIOSK</span>
        </div>
      </div>
    </div>
  );
};
