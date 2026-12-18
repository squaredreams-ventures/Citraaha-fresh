import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import {
  BatteryLow,
  Check,
  CheckCircle2,
  Droplet,
  FlaskConical,
  Leaf,
  Package,
  ShieldCheck,
  TrendingDown,
  X,
  Zap,
} from 'lucide-react';
import {
  COMPARISON_RIVALS,
  NUTRITION_METRICS,
  UPCYCLED_CRAFTS,
  type ComparisonRival,
  type UpcycledCraftItem,
} from '../data/citraahaData';
import {
  computeNodeConnectorPath,
  computeSqueezeState,
  resolveComparisonRival,
  type NodeConnectorGeometry,
} from '../utils/scrollytelling';
import { CrystalJuiceLineArt } from './CrystalJuiceLineArt';
import {
  FreshOrangeJuiceArt,
  PackagedIceCreamConeArt,
  PackagedSodaBottleArt,
} from './ComparisonLineArt';

/* Custom SVG Icons for Visual-First Comparisons */
const CitrusSliceIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" />
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 2.5v7.3M12 14.2v7.3M2.5 12h7.3M14.2 12h7.3M5.3 5.3l5.1 5.1M13.6 13.6l5.1 5.1M18.7 5.3l-5.1 5.1M10.4 13.6l-5.1 5.1" />
  </svg>
);

const SugarCubesIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
    <rect x="3" y="13" width="7" height="7" rx="1.2" />
    <rect x="13" y="13" width="7" height="7" rx="1.2" />
    <rect x="8" y="4" width="7" height="7" rx="1.2" />
  </svg>
);

const ZeroSugarIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
    <rect x="7" y="7" width="10" height="10" rx="2" />
    <path d="M3 21L21 3" strokeLinecap="round" />
  </svg>
);

const MeltingScoopIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
    <path d="M5 13a7 7 0 0 1 14 0" />
    <path d="M4 13c0 1.6 1.5 2 2.5 2s1.5 2 2.5 2 1.5-2 3-2 2 2.5 3.5 2.5 1.8-2 2.8-2.5c1-.5 1.7-1 1.7-2H4Z" />
  </svg>
);

function renderHighlightIcon(icon: ComparisonRival['citraahaHighlights'][number]['icon']) {
  switch (icon) {
    case 'citrus':
      return <CitrusSliceIcon className="w-4 h-4" />;
    case 'droplet':
      return <Droplet className="w-4 h-4" />;
    case 'shield':
      return <ShieldCheck className="w-4 h-4" />;
    case 'spark':
      return <Zap className="w-4 h-4" />;
    case 'zero-sugar':
      return <ZeroSugarIcon className="w-4 h-4" />;
    default:
      return <CheckCircle2 className="w-4 h-4" />;
  }
}

function renderRivalIcon(icon: ComparisonRival['rivalDrawbacks'][number]['icon']) {
  switch (icon) {
    case 'sugar-cubes':
      return <SugarCubesIcon className="w-4 h-4" />;
    case 'flask':
      return <FlaskConical className="w-4 h-4" />;
    case 'crash':
      return <TrendingDown className="w-4 h-4" />;
    case 'scoop':
      return <MeltingScoopIcon className="w-4 h-4" />;
    case 'battery':
      return <BatteryLow className="w-4 h-4" />;
    case 'package':
      return <Package className="w-4 h-4" />;
  }
}

/* Bespoke Architectural SVG Preview for the Upcycled Peel Craft Toggle */
const UpcycledCraftVisual: React.FC<{ craftId: UpcycledCraftItem['id'] }> = ({ craftId }) => {
  if (craftId === 'coaster') {
    return (
      <svg viewBox="0 0 180 120" className="w-40 h-28" aria-hidden="true">
        <ellipse cx="90" cy="76" rx="58" ry="26" fill="#C6A987" fillOpacity="0.32" />
        <ellipse cx="90" cy="64" rx="56" ry="25" fill="#E6B98A" stroke="#F47B16" strokeWidth="1.6" />
        <ellipse cx="90" cy="64" rx="42" ry="18" fill="none" stroke="#8C5828" strokeDasharray="3 4" strokeWidth="1" />
        <circle cx="90" cy="60" r="3" fill="#F47B16" />
        <circle cx="90" cy="68" r="3" fill="#F47B16" />
      </svg>
    );
  }
  if (craftId === 'keepsake-box') {
    return (
      <svg viewBox="0 0 180 120" className="w-40 h-28" aria-hidden="true">
        <polygon points="90,22 142,42 142,84 90,104 38,84 38,42" fill="#E8C296" stroke="#F47B16" strokeWidth="1.6" />
        <polygon points="90,22 142,42 90,62 38,42" fill="#F6DFC2" stroke="#C6A987" strokeWidth="1.2" />
        <line x1="90" y1="62" x2="90" y2="104" stroke="#B68A5B" strokeWidth="1.2" />
        <circle cx="90" cy="39" r="2.6" fill="#F47B16" />
        <circle cx="90" cy="46" r="2.6" fill="#F47B16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 120" className="w-40 h-28" aria-hidden="true">
      <rect x="64" y="16" width="52" height="90" rx="8" fill="#F5D9B5" stroke="#F47B16" strokeWidth="1.6" />
      <circle cx="90" cy="30" r="4" fill="#FFFFFF" stroke="#1E5AA8" strokeWidth="1.2" />
      <path d="M90 26 C92 16 102 10 108 14" fill="none" stroke="#F47B16" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="90" cy="58" r="3.2" fill="#F47B16" />
      <circle cx="90" cy="68" r="3.2" fill="#F47B16" />
      <line x1="76" y1="84" x2="104" y2="84" stroke="#8C5828" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="80" y1="92" x2="100" y2="92" stroke="#8C5828" strokeOpacity="0.45" strokeWidth="1.2" />
    </svg>
  );
};

export const NutritionComparisonFold: React.FC = () => {
  const squeezeSectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: squeezeSectionRef,
    offset: ['start end', 'end start'],
  });

  const [manualStage, setManualStage] = useState<number | null>(null);
  const [scrollStage, setScrollStage] = useState(0.65);
  const [activeCraftId, setActiveCraftId] = useState<UpcycledCraftItem['id']>('coaster');
  const [activeRivalId, setActiveRivalId] = useState<ComparisonRival['id']>('sodas');
  const [hoveredMetricId, setHoveredMetricId] = useState<string | null>(null);

  const diagramContainerRef = useRef<HTMLDivElement | null>(null);
  const centerBoxRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [connectors, setConnectors] = useState<
    Array<{ id: string; side: 'left' | 'right'; geom: NodeConnectorGeometry }>
  >([]);
  const [diagramSize, setDiagramSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const measureConnectors = useCallback(() => {
    const container = diagramContainerRef.current;
    const centerEl = centerBoxRef.current;
    if (!container || !centerEl) return;

    const containerRect = container.getBoundingClientRect();
    const centerRect = centerEl.getBoundingClientRect();
    const centerBox = {
      left: centerRect.left - containerRect.left,
      top: centerRect.top - containerRect.top,
      width: centerRect.width,
      height: centerRect.height,
    };

    const leftAnchors = [0.3, 0.72];
    const rightAnchors = [0.22, 0.52, 0.82];
    const next: Array<{ id: string; side: 'left' | 'right'; geom: NodeConnectorGeometry }> = [];

    NUTRITION_METRICS.slice(0, 2).forEach((metric, idx) => {
      const el = nodeRefs.current[metric.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      next.push({
        id: metric.id,
        side: 'left',
        geom: computeNodeConnectorPath(
          {
            left: r.left - containerRect.left,
            top: r.top - containerRect.top,
            width: r.width,
            height: r.height,
          },
          centerBox,
          'left',
          leftAnchors[idx] ?? 0.5,
        ),
      });
    });

    NUTRITION_METRICS.slice(2, 5).forEach((metric, idx) => {
      const el = nodeRefs.current[metric.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      next.push({
        id: metric.id,
        side: 'right',
        geom: computeNodeConnectorPath(
          {
            left: r.left - containerRect.left,
            top: r.top - containerRect.top,
            width: r.width,
            height: r.height,
          },
          centerBox,
          'right',
          rightAnchors[idx] ?? 0.5,
        ),
      });
    });

    setDiagramSize({ width: containerRect.width, height: containerRect.height });
    setConnectors(next);
  }, []);

  useEffect(() => {
    measureConnectors();
    const rafId = window.requestAnimationFrame(measureConnectors);
    const container = diagramContainerRef.current;
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && container) {
      observer = new ResizeObserver(measureConnectors);
      observer.observe(container);
    }
    window.addEventListener('resize', measureConnectors);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', measureConnectors);
    };
  }, [measureConnectors]);

  React.useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      // Map vertical viewport scroll smoothly into 0..1 squeeze sequence
      const mapped = Math.max(0, Math.min(1, (v - 0.15) / 0.55));
      setScrollStage(mapped);
    });
  }, [scrollYProgress]);

  const effectiveProgress = manualStage !== null ? manualStage : scrollStage;
  const squeeze = computeSqueezeState(effectiveProgress);

  const activeCraft =
    UPCYCLED_CRAFTS.find((c) => c.id === activeCraftId) ?? UPCYCLED_CRAFTS[0];
  const activeRival = resolveComparisonRival(COMPARISON_RIVALS, activeRivalId);

  return (
    <div id="purity" className="scroll-mt-24">
      {/* PART A: Valencia Squeeze, Nutrition Spotlight & Zero-Waste Circular Craft */}
      <section
        ref={squeezeSectionRef}
        className="relative py-24 sm:py-32 px-5 sm:px-8 mesh-gradient-citrus transition-colors duration-300 overflow-hidden"
      >
        {/* Ambient Valencia Orange & Cobalt Blue light blooms refracting through the Liquid Glass boxes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-[12%] w-96 h-96 rounded-full bg-[#1E5AA8]/16 dark:bg-[#4D94FF]/22 blur-3xl animate-drift-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 right-[14%] w-[26rem] h-[26rem] rounded-full bg-[#F47B16]/20 dark:bg-[#FF861F]/24 blur-3xl animate-drift-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 w-[34rem] h-72 rounded-full bg-gradient-to-r from-[#1E5AA8]/16 via-[#F47B16]/18 to-[#1E5AA8]/14 dark:from-[#4D94FF]/20 dark:via-[#FF861F]/22 dark:to-[#4D94FF]/18 blur-3xl"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs text-[#F47B16] dark:text-[#FF861F] mb-3">
                03. Pure Nutrition & Zero-Waste Circular Craft
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] text-[#0D253F] dark:text-[#F8FAFC]">
                Nothing Added. Nothing Wasted.
              </h2>
            </div>

            {/* Interactive Squeeze Stage Selector */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0D2036] border border-[#0D253F]/10 dark:border-white/12 self-start lg:self-auto">
              {(
                [
                  { label: 'Whole Fruit', value: 0.06 },
                  { label: 'Slice & Press', value: 0.56 },
                  { label: 'Zero-Waste Split', value: 0.96 },
                ] as const
              ).map((phaseBtn) => {
                const isSelected =
                  (phaseBtn.value < 0.2 && squeeze.phase === 'whole') ||
                  (phaseBtn.value > 0.4 &&
                    phaseBtn.value < 0.8 &&
                    (squeeze.phase === 'slicing' || squeeze.phase === 'pressing')) ||
                  (phaseBtn.value > 0.8 && squeeze.phase === 'circular');
                return (
                  <button
                    key={phaseBtn.label}
                    type="button"
                    onClick={() => setManualStage(phaseBtn.value)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0D253F] dark:bg-[#FF861F] text-white'
                        : 'text-[#3B536E] dark:text-[#B8D0EB] hover:text-[#0D253F] dark:hover:text-white'
                    }`}
                  >
                    {phaseBtn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focal Centerpiece: Gleaming Crystal Glass + Connected Circular Nutrition Nodes */}
          <div
            ref={diagramContainerRef}
            data-testid="purity-nodes-diagram"
            className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center"
          >
            {/* Architectural SVG Schematic Connectors Linking Every Circular Node to Center Box (Desktop) */}
            {diagramSize.width > 0 && connectors.length > 0 && (
              <svg
                aria-hidden="true"
                data-testid="purity-node-connectors"
                width={diagramSize.width}
                height={diagramSize.height}
                viewBox={`0 0 ${diagramSize.width} ${diagramSize.height}`}
                className="pointer-events-none hidden lg:block absolute inset-0 z-0 overflow-visible"
                fill="none"
              >
                {connectors.map(({ id, geom }, idx) => {
                  const isHighlighted = hoveredMetricId === id;
                  return (
                    <g key={id}>
                      {/* Primary curved schematic connector */}
                      <path
                        d={geom.path}
                        className={
                          isHighlighted
                            ? 'stroke-[#F47B16] dark:stroke-[#FF861F] transition-colors duration-200'
                            : 'stroke-[#1E5AA8]/38 dark:stroke-[#4D94FF]/45 transition-colors duration-200'
                        }
                        strokeWidth={isHighlighted ? 2.2 : 1.5}
                        strokeLinecap="round"
                      />

                      {/* Animated citrus flow pulse traveling along connector */}
                      <motion.path
                        d={geom.path}
                        className="stroke-[#F47B16] dark:stroke-[#FF861F]"
                        strokeWidth={isHighlighted ? 2.4 : 1.8}
                        strokeLinecap="round"
                        strokeDasharray="6 18"
                        strokeOpacity={isHighlighted ? 0.95 : 0.65}
                        animate={{ strokeDashoffset: [24, 0] }}
                        transition={{
                          duration: 2.2,
                          delay: idx * 0.22,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      />

                      {/* Circular node rim anchor pin */}
                      <circle
                        cx={geom.startX}
                        cy={geom.startY}
                        r="4.5"
                        className="fill-white dark:fill-[#0D2036] stroke-[#1E5AA8] dark:stroke-[#4D94FF]"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx={geom.startX}
                        cy={geom.startY}
                        r="2"
                        className="fill-[#F47B16] dark:fill-[#FF861F]"
                      />

                      {/* Center box border terminal pin */}
                      <circle
                        cx={geom.endX}
                        cy={geom.endY}
                        r="5.5"
                        className="fill-[#F47B16]/18 dark:fill-[#FF861F]/24"
                      />
                      <circle
                        cx={geom.endX}
                        cy={geom.endY}
                        r="3"
                        className="fill-[#F47B16] dark:fill-[#FF861F] stroke-white dark:stroke-[#081728]"
                        strokeWidth="1.4"
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Left Circular Nutrition Nodes (2 metrics) */}
            <div className="lg:col-span-3 flex flex-wrap justify-center lg:flex-col lg:items-center gap-5 lg:gap-10 order-2 lg:order-1 relative z-10">
              {NUTRITION_METRICS.slice(0, 2).map((metric) => (
                <div
                  key={metric.id}
                  ref={(el) => {
                    nodeRefs.current[metric.id] = el;
                  }}
                  data-testid={`nutrition-node-${metric.id}`}
                  onMouseEnter={() => setHoveredMetricId(metric.id)}
                  onMouseLeave={() => setHoveredMetricId(null)}
                  className="group relative w-[178px] h-[178px] sm:w-[190px] sm:h-[190px] xl:w-[196px] xl:h-[196px] rounded-full p-5 apple-liquid-glass apple-liquid-glass-orb glass-sheen hover:ring-1 hover:ring-[#F47B16]/55 dark:hover:ring-[#FF861F]/65 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-[1.03]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-full border border-dashed border-[#1E5AA8]/16 dark:border-[#4D94FF]/22 group-hover:border-[#F47B16]/40 transition-colors"
                  />
                  <div className="relative z-10 font-mono-tech font-bold text-2xl text-[#1E5AA8] dark:text-[#4D94FF] leading-none">
                    {metric.value}
                  </div>
                  <div className="relative z-10 font-display font-bold text-[14px] leading-tight text-[#0D253F] dark:text-[#F8FAFC] mt-1.5">
                    {metric.label}
                  </div>
                  <p className="relative z-10 text-[11px] text-[#3B536E] dark:text-[#B8D0EB] mt-1.5 leading-[1.35] max-w-[140px]">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Center Focal Hero: Animated Valencia Halves Pouring into Animated SVG Crystal Glass */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center relative z-10">
              {/* Top Animated Squeeze Motion Cue (Two Valencia Oranges -> Halves -> Luminous Pour) */}
              <div className="w-full max-w-[380px] mb-3">
                <svg
                  viewBox="0 0 360 118"
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label="Two Valencia oranges slicing cleanly into halves and pressing fresh luminous orange juice downward"
                >
                  {/* Left Valencia Orange Half */}
                  <g
                    style={{
                      transform: `translate(${-squeeze.orangeSplitOffset * 28}px, ${squeeze.pressDropProgress * 12}px) rotate(${-squeeze.orangeSplitOffset * 18}deg)`,
                      transformOrigin: '132px 52px',
                      transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <circle cx="132" cy="52" r="34" fill="#F47B16" />
                    <circle cx="132" cy="52" r="28" fill="#FFB347" />
                    <circle cx="132" cy="52" r="24" fill="#FF921C" />
                    <path
                      d="M132 28v48M108 52h48M115 35l34 34M149 35l-34 34"
                      stroke="#FFF4E0"
                      strokeWidth="1.5"
                      strokeOpacity="0.85"
                    />
                  </g>

                  {/* Right Valencia Orange Half */}
                  <g
                    style={{
                      transform: `translate(${squeeze.orangeSplitOffset * 28}px, ${squeeze.pressDropProgress * 12}px) rotate(${squeeze.orangeSplitOffset * 18}deg)`,
                      transformOrigin: '228px 52px',
                      transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <circle cx="228" cy="52" r="34" fill="#F47B16" />
                    <circle cx="228" cy="52" r="28" fill="#FFB347" />
                    <circle cx="228" cy="52" r="24" fill="#FF921C" />
                    <path
                      d="M228 28v48M204 52h48M211 35l34 34M245 35l-34 34"
                      stroke="#FFF4E0"
                      strokeWidth="1.5"
                      strokeOpacity="0.85"
                    />
                  </g>

                  {/* Luminous Cold-Pressed Juice Stream */}
                  <path
                    d="M174 62 Q180 88 180 116 Q180 88 186 62 Z"
                    fill="#FF861F"
                    style={{
                      opacity: Math.max(0.28, squeeze.juiceStreamOpacity),
                      transition: 'opacity 250ms ease',
                    }}
                  />
                  <circle
                    cx="180"
                    cy="94"
                    r="3.5"
                    fill="#FFD89B"
                    style={{ opacity: Math.max(0.2, squeeze.juiceStreamOpacity) }}
                  />
                </svg>
              </div>

              {/* Animated SVG Line-Art Crystal Glass inside Sculpted Apple Liquid Glass Frame */}
              <div
                ref={centerBoxRef}
                data-testid="purity-center-box"
                className="relative w-full max-w-[460px] aspect-[4/3] rounded-[28px] overflow-hidden apple-liquid-glass glass-sheen"
              >
                <CrystalJuiceLineArt
                  fillPercent={squeeze.glassFillPercent}
                  streamOpacity={squeeze.juiceStreamOpacity}
                />

                {/* Subtle bottom glass bar with fill indicator */}
                <div className="absolute z-20 inset-x-4 bottom-4 px-4 py-2.5 rounded-2xl apple-liquid-glass flex items-center justify-between text-xs font-mono-tech">
                  <span className="relative z-10 text-[#0D253F] dark:text-white font-semibold">
                    Live Extraction · 0g Added Sugar
                  </span>
                  <span className="relative z-10 text-[#F47B16] dark:text-[#FF861F] font-bold">
                    {squeeze.glassFillPercent}% Pure Fill
                  </span>
                </div>
              </div>
            </div>

            {/* Right Circular Nutrition Nodes (3 metrics) */}
            <div className="lg:col-span-3 flex flex-wrap justify-center lg:flex-col lg:items-center gap-4 lg:gap-5 order-3 relative z-10">
              {NUTRITION_METRICS.slice(2, 5).map((metric) => (
                <div
                  key={metric.id}
                  ref={(el) => {
                    nodeRefs.current[metric.id] = el;
                  }}
                  data-testid={`nutrition-node-${metric.id}`}
                  onMouseEnter={() => setHoveredMetricId(metric.id)}
                  onMouseLeave={() => setHoveredMetricId(null)}
                  className="group relative w-[178px] h-[178px] sm:w-[190px] sm:h-[190px] xl:w-[196px] xl:h-[196px] rounded-full p-5 apple-liquid-glass apple-liquid-glass-orb glass-sheen hover:ring-1 hover:ring-[#F47B16]/55 dark:hover:ring-[#FF861F]/65 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-[1.03]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-full border border-dashed border-[#1E5AA8]/16 dark:border-[#4D94FF]/22 group-hover:border-[#F47B16]/40 transition-colors"
                  />
                  <div className="relative z-10 font-mono-tech font-bold text-2xl text-[#1E5AA8] dark:text-[#4D94FF] leading-none">
                    {metric.value}
                  </div>
                  <div className="relative z-10 font-display font-bold text-[13px] leading-tight text-[#0D253F] dark:text-[#F8FAFC] mt-1.5 max-w-[144px]">
                    {metric.label}
                  </div>
                  <p className="relative z-10 text-[10.5px] text-[#3B536E] dark:text-[#B8D0EB] mt-1.5 leading-[1.32] max-w-[138px]">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Zero-Waste Peel Split Animation Panel */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Peel Half -> Organic Soil / Compost */}
            <div className="rounded-[28px] p-7 apple-liquid-glass glass-sheen flex flex-col justify-between gap-5">
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs text-[#1E5AA8] dark:text-[#4D94FF] mb-1">
                    Left Peel Half · Bio-Circular Return
                  </p>
                  <h3 className="font-display font-bold text-2xl text-[#0D253F] dark:text-[#F8FAFC]">
                    Returned to earth.
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#1E5AA8]/10 dark:bg-[#4D94FF]/15 text-[#1E5AA8] dark:text-[#4D94FF] flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-6">
                <svg viewBox="0 0 140 96" className="w-32 h-24 shrink-0" aria-hidden="true">
                  {/* Squeezed Valencia rind arcing down into nutrient-rich compost */}
                  <path
                    d="M22 44 C26 18 68 18 72 44 Z"
                    fill="#F47B16"
                    fillOpacity="0.9"
                  />
                  <path
                    d="M28 44 C32 24 62 24 66 44 Z"
                    fill="#FFF3E0"
                  />
                  <path
                    d="M72 46 Q92 46 102 64"
                    fill="none"
                    stroke="#1E5AA8"
                    strokeDasharray="3 3"
                    strokeWidth="1.5"
                  />
                  {/* Rich organic compost mound & sprout */}
                  <path
                    d="M66 84 C74 62 118 62 128 84 Z"
                    fill="#5C4033"
                  />
                  <path
                    d="M97 66 V50 M97 56 C106 52 111 45 104 42 C99 45 97 51 97 56 Z M97 58 C88 54 84 48 90 45 C95 47 97 53 97 58 Z"
                    fill="#2E7D32"
                    stroke="#2E7D32"
                    strokeWidth="1.2"
                  />
                </svg>
                <p className="text-sm text-[#3B536E] dark:text-[#B8D0EB] leading-relaxed">
                  Spent citrus pulp and rinds from every Hyderabad kiosk are collected daily and aerobically composted into nitrogen-balanced organic soil for local farms.
                </p>
              </div>
            </div>

            {/* Right Peel Half -> Upcycled Handmade Craft (Interactive Toggle) */}
            <div className="rounded-[28px] p-7 apple-liquid-glass glass-sheen flex flex-col justify-between gap-5">
              <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs text-[#F47B16] dark:text-[#FF861F] mb-1">
                    Right Peel Half · Upcycled Objects
                  </p>
                  <h3 className="font-display font-bold text-2xl text-[#0D253F] dark:text-[#F8FAFC]">
                    Reimagined as craft.
                  </h3>
                </div>

                {/* Interactive Craft Switcher */}
                <div
                  role="tablist"
                  aria-label="Upcycled citrus peel crafts"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/55 dark:bg-[#071321]/55 backdrop-blur-md border border-white/70 dark:border-white/15"
                >
                  {UPCYCLED_CRAFTS.map((craft) => (
                    <button
                      key={craft.id}
                      type="button"
                      role="tab"
                      aria-selected={activeCraftId === craft.id}
                      onClick={() => setActiveCraftId(craft.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        activeCraftId === craft.id
                          ? 'bg-[#F47B16] text-white'
                          : 'text-[#3B536E] dark:text-[#B8D0EB] hover:text-[#0D253F] dark:hover:text-white'
                      }`}
                    >
                      {craft.label}
                    </button>
                  ))}
                </div>
              </div>

              <motion.div
                key={activeCraft.id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex flex-col sm:flex-row items-center gap-5"
              >
                <div className="shrink-0 flex items-center justify-center">
                  <UpcycledCraftVisual craftId={activeCraft.id} />
                </div>
                <div>
                  <div className="font-display font-bold text-lg text-[#0D253F] dark:text-[#F8FAFC]">
                    {activeCraft.title}
                  </div>
                  <p className="text-sm text-[#3B536E] dark:text-[#B8D0EB] mt-1 leading-relaxed">
                    {activeCraft.detail}
                  </p>
                  <p className="font-mono-tech text-[11px] text-[#1E5AA8] dark:text-[#4D94FF] mt-2">
                    {activeCraft.composition}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* PART B: Open Visual-First Split Comparison — Fresh Orange Juice vs. Packaged Junk */}
      <section className="relative py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF8F5] dark:bg-[#071321] border-t border-[#0D253F]/8 dark:border-white/8 transition-colors duration-300 overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs text-[#15803D] dark:text-[#4ADE80] mb-3">
                04. The Honest Comparison
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] text-[#0D253F] dark:text-[#F8FAFC]">
                Fresh Whole Fruit vs. Packaged Junk.
              </h2>
            </div>

            {/* Clean 2-Option Rival Switcher (Carbonated Sodas & Packaged Ice Cream) */}
            <div
              role="tablist"
              aria-label="Compare Citraaha against packaged alternatives"
              className="inline-flex items-center gap-1 p-1.5 rounded-2xl liquid-glass self-start lg:self-auto"
            >
              {COMPARISON_RIVALS.map((rival) => {
                const active = rival.id === activeRival.id;
                return (
                  <button
                    key={rival.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveRivalId(rival.id)}
                    className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B16] ${
                      active
                        ? 'bg-[#F47B16] dark:bg-[#FF861F] text-white shadow-sm'
                        : 'text-[#3B536E] dark:text-[#B8D0EB] hover:text-[#0D253F] dark:hover:text-white'
                    }`}
                  >
                    {rival.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open, Card-Free Side-by-Side Split with Vertical Center Divider */}
          <div
            data-testid="honest-comparison-split"
            className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-start gap-10 lg:gap-12"
          >
            {/* LEFT SIDE: Citraaha Fresh Valencia Orange Juice (Positive · Fresh Green) */}
            <div data-testid="comparison-fresh-column" className="flex flex-col">
              {/* Open Animated Filled Line-Art Glass (No Card Background) */}
              <div className="flex justify-center items-end min-h-[214px] sm:min-h-[230px] mb-7">
                <FreshOrangeJuiceArt />
              </div>

              <div className="text-center lg:text-left pb-6 border-b border-[#15803D]/20 dark:border-[#4ADE80]/20">
                <p className="font-mono-tech text-[11px] font-bold tracking-wide text-[#15803D] dark:text-[#4ADE80]">
                  {activeRival.citraahaKicker}
                </p>
                <h3 className="font-display font-extrabold text-2xl sm:text-[1.85rem] leading-tight text-[#0D253F] dark:text-[#F8FAFC] mt-2">
                  Citraaha Fresh Valencia OJ
                </h3>
              </div>

              {/* Balanced 4-Point Fresh Green Positive Checklist (Unboxed) */}
              <motion.ul
                key={`fresh-${activeRival.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[#0D253F]/8 dark:divide-white/10"
              >
                {activeRival.citraahaHighlights.map((item) => (
                  <li key={item.label} className="py-4 flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-[#15803D]/12 dark:bg-[#4ADE80]/16 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center shrink-0"
                    >
                      <Check className="w-4 h-4 stroke-[2.6]" />
                    </span>
                    <span className="text-[#15803D]/85 dark:text-[#4ADE80]/85 shrink-0">
                      {renderHighlightIcon(item.icon)}
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#0D253F] dark:text-[#F8FAFC] leading-snug">
                      {item.label}
                    </span>
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* CENTER DIVIDER: Vertical on Desktop, Horizontal on Mobile */}
            <div
              aria-hidden="true"
              data-testid="comparison-center-divider"
              className="hidden lg:flex flex-col items-center self-stretch py-4"
            >
              <div className="w-px flex-1 bg-gradient-to-b from-transparent via-[#0D253F]/18 dark:via-white/20 to-[#0D253F]/18 dark:to-white/20" />
              <span className="my-5 w-11 h-11 rounded-full border border-[#0D253F]/16 dark:border-white/20 bg-[#FAF8F5] dark:bg-[#071321] font-mono-tech font-bold text-xs tracking-wider text-[#0D253F] dark:text-[#E2ECF7] flex items-center justify-center shrink-0">
                VS
              </span>
              <div className="w-px flex-1 bg-gradient-to-t from-transparent via-[#0D253F]/18 dark:via-white/20 to-[#0D253F]/18 dark:to-white/20" />
            </div>

            <div aria-hidden="true" className="flex lg:hidden items-center gap-4 my-1">
              <div className="h-px flex-1 bg-[#0D253F]/15 dark:bg-white/15" />
              <span className="w-10 h-10 rounded-full border border-[#0D253F]/16 dark:border-white/20 font-mono-tech font-bold text-xs tracking-wider text-[#0D253F] dark:text-[#E2ECF7] flex items-center justify-center shrink-0">
                VS
              </span>
              <div className="h-px flex-1 bg-[#0D253F]/15 dark:bg-white/15" />
            </div>

            {/* RIGHT SIDE: Packaged Junk Alternative (Negative · Coral Red) */}
            <motion.div
              key={activeRival.id}
              data-testid="comparison-rival-column"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              {/* Open Animated Filled Line-Art Packaged Vessel (Bottle or Cone — No Card Background) */}
              <div className="flex justify-center items-end min-h-[214px] sm:min-h-[230px] mb-7">
                {activeRival.id === 'sodas' ? (
                  <PackagedSodaBottleArt />
                ) : (
                  <PackagedIceCreamConeArt />
                )}
              </div>

              <div className="text-center lg:text-left pb-6 border-b border-[#C83A32]/22 dark:border-[#F87171]/22">
                <p className="font-mono-tech text-[11px] font-bold tracking-wide text-[#C83A32] dark:text-[#F87171]">
                  {activeRival.vesselKicker}
                </p>
                <h3 className="font-display font-bold text-2xl sm:text-[1.85rem] leading-tight text-[#3B536E] dark:text-[#B8D0EB] mt-2">
                  {activeRival.title}
                </h3>
              </div>

              {/* Balanced 4-Point Coral-Red Negative List (Unboxed) */}
              <ul className="divide-y divide-[#0D253F]/8 dark:divide-white/10">
                {activeRival.rivalDrawbacks.map((item) => (
                  <li key={item.label} className="py-4 flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-[#C83A32]/12 dark:bg-[#F87171]/16 text-[#C83A32] dark:text-[#F87171] flex items-center justify-center shrink-0"
                    >
                      <X className="w-4 h-4 stroke-[2.6]" />
                    </span>
                    <span className="text-[#C83A32]/80 dark:text-[#F87171]/80 shrink-0">
                      {renderRivalIcon(item.icon)}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#3B536E] dark:text-[#B8D0EB] leading-snug">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
