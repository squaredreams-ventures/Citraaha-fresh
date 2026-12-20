import React, { useId } from 'react';
import { CITRAAHA_ICON_SVG, CITRAAHA_WORDMARK_SVG } from '../data/citraahaLogoSvg';
import { extractSvgElementsFor2D, isWordmarkColonPath } from '../utils/svgLogoGeometry';

interface CitraahaIconProps {
  className?: string;
  size?: number;
  variant?: 'glass-juice' | 'orange' | 'white' | 'cobalt';
  'aria-hidden'?: boolean;
}

const CANONICAL_SVG = extractSvgElementsFor2D(CITRAAHA_ICON_SVG);
const CANONICAL_WORDMARK_SVG = extractSvgElementsFor2D(CITRAAHA_WORDMARK_SVG);

/**
 * 2D Citraaha: icon mark rendered directly from the same canonical SVG source
 * used by the 3D Hero SVGLoader pipeline so 2D and 3D contours stay 100% 1:1.
 */
export const CitraahaIconSvg: React.FC<CitraahaIconProps> = ({
  className = '',
  size = 36,
  variant = 'glass-juice',
  'aria-hidden': ariaHidden = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const juiceGradId = `citraaha-juice-${uid}`;
  const glassRimId = `citraaha-glass-${uid}`;
  const sheenId = `citraaha-sheen-${uid}`;

  const { viewBox, elements } = CANONICAL_SVG;
  const aspectRatio = viewBox.height / viewBox.width;
  const strokeWidth = Math.max(0.8, Math.min(viewBox.width, viewBox.height) * 0.013);

  const isMonochrome = variant === 'white' || variant === 'cobalt';
  const monoFill = variant === 'white' ? '#FFFFFF' : '#0D253F';
  const shapeFill = isMonochrome ? monoFill : `url(#${juiceGradId})`;
  const shapeStroke = isMonochrome ? 'none' : `url(#${glassRimId})`;

  return (
    <svg
      width={size}
      height={Math.round(size * aspectRatio)}
      viewBox={viewBox.raw}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaHidden}
    >
      <defs>
        <linearGradient id={juiceGradId} x1="20%" y1="5%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFB83D" />
          <stop offset="46%" stopColor="#F47B16" />
          <stop offset="100%" stopColor="#D95700" />
        </linearGradient>
        <linearGradient id={glassRimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#B8D0EB" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {elements.map((el, index) => {
        const key = `${el.tag}-${index}`;
        const sharedProps = {
          fill: shapeFill,
          stroke: shapeStroke,
          strokeWidth: isMonochrome ? 0 : strokeWidth,
          strokeLinejoin: 'round' as const,
        };

        if (el.tag === 'path' && el.attrs.d) {
          return (
            <g key={key}>
              <path d={el.attrs.d} {...sharedProps} />
              {!isMonochrome && (
                <path
                  d={el.attrs.d}
                  fill={`url(#${sheenId})`}
                  opacity="0.55"
                />
              )}
            </g>
          );
        }

        if (el.tag === 'circle') {
          const cx = Number(el.attrs.cx ?? 0);
          const cy = Number(el.attrs.cy ?? 0);
          const r = Number(el.attrs.r ?? 0);
          return (
            <g key={key}>
              <circle cx={cx} cy={cy} r={r} {...sharedProps} />
              {!isMonochrome && r > 0 && (
                <circle
                  cx={cx - r * 0.28}
                  cy={cy - r * 0.3}
                  r={r * 0.26}
                  fill="#FFFFFF"
                  fillOpacity="0.65"
                />
              )}
            </g>
          );
        }

        if (el.tag === 'ellipse') {
          return (
            <ellipse
              key={key}
              cx={el.attrs.cx}
              cy={el.attrs.cy}
              rx={el.attrs.rx}
              ry={el.attrs.ry}
              {...sharedProps}
            />
          );
        }

        if (el.tag === 'rect') {
          return (
            <rect
              key={key}
              x={el.attrs.x}
              y={el.attrs.y}
              width={el.attrs.width}
              height={el.attrs.height}
              rx={el.attrs.rx}
              ry={el.attrs.ry}
              {...sharedProps}
            />
          );
        }

        if (el.tag === 'polygon' && el.attrs.points) {
          return <polygon key={key} points={el.attrs.points} {...sharedProps} />;
        }

        return null;
      })}
    </svg>
  );
};

interface CitraahaWordmarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  inverted?: boolean;
  color?: 'default' | 'orange';
}

export const CitraahaWordmark: React.FC<CitraahaWordmarkProps> = ({
  className = '',
  size = 'md',
  inverted = false,
  color = 'default',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-[22px]'
      : size === 'lg'
        ? 'h-[38px] sm:h-[48px]'
        : size === 'xl'
          ? 'h-[48px] sm:h-[58px]'
          : 'h-[26px]';

  const { viewBox, elements } = CANONICAL_WORDMARK_SVG;
  const letterFillClass =
    color === 'orange'
      ? 'fill-[#FF7A00]'
      : inverted
        ? 'fill-white'
        : 'fill-[#0D253F] dark:fill-white';
  const colonFillClass =
    color === 'orange' ? 'fill-[#FF7A00]' : 'fill-[#f68c1f] dark:fill-[#FF861F]';

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        viewBox={viewBox.raw}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Citraaha:"
        className={`${heightClass} w-auto block`}
      >
        {elements.map((el, index) => {
          if (el.tag !== 'path' || !el.attrs.d) return null;
          const isColon = isWordmarkColonPath(el.attrs.d, viewBox);
          return (
            <path
              key={`wordmark-path-${index}`}
              d={el.attrs.d}
              data-part={isColon ? 'colon' : 'letters'}
              className={`transition-colors duration-300 ${
                isColon ? colonFillClass : letterFillClass
              }`}
            />
          );
        })}
      </svg>
    </span>
  );
};
