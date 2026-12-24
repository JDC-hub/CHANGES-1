import React from 'react';

export interface PixelUiIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  absoluteStrokeWidth?: boolean;
  title?: string;
}

type RectDef = readonly [number, number, number?, number?, number?];

const R: React.FC<{ rects: readonly RectDef[] }> = ({ rects }) => (
  <>
    {rects.map(([x, y, w = 1, h = 1, o], i) => (
      <rect
        key={i}
        x={x}
        y={y}
        width={w}
        height={h}
        fill="currentColor"
        opacity={o}
      />
    ))}
  </>
);

function makePixelIcon(
  displayName: string,
  rects: readonly RectDef[],
): React.FC<PixelUiIconProps> {
  const Icon: React.FC<PixelUiIconProps> = ({
    size,
    width,
    height,
    className = '',
    strokeWidth: _strokeWidth,
    absoluteStrokeWidth: _abs,
    title,
    ...rest
  }) => {
    const resolvedW = size ?? width ?? (className.includes('w-') ? undefined : 16);
    const resolvedH = size ?? height ?? (className.includes('h-') ? undefined : 16);
    return (
      <svg
        viewBox="0 0 16 16"
        width={resolvedW}
        height={resolvedH}
        fill="none"
        shapeRendering="crispEdges"
        className={`pixelated shrink-0 inline-block ${className}`.trim()}
        aria-hidden={title ? undefined : true}
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        <R rects={rects} />
      </svg>
    );
  };
  Icon.displayName = displayName;
  return Icon;
}

/* ==================== ARROWS & CHEVRONS ==================== */
export const ArrowLeft = makePixelIcon('ArrowLeft', [
  [3, 7, 10, 2],
  [5, 5, 2, 2],
  [7, 3, 2, 2],
  [5, 9, 2, 2],
  [7, 11, 2, 2],
]);

export const ArrowRight = makePixelIcon('ArrowRight', [
  [3, 7, 10, 2],
  [9, 5, 2, 2],
  [7, 3, 2, 2],
  [9, 9, 2, 2],
  [7, 11, 2, 2],
]);

export const ArrowUp = makePixelIcon('ArrowUp', [
  [7, 3, 2, 10],
  [5, 5, 2, 2],
  [3, 7, 2, 2],
  [9, 5, 2, 2],
  [11, 7, 2, 2],
]);

export const ArrowUpRight = makePixelIcon('ArrowUpRight', [
  [6, 3, 7, 2],
  [11, 3, 2, 7],
  [9, 5, 2, 2],
  [7, 7, 2, 2],
  [5, 9, 2, 2],
  [3, 11, 2, 2],
]);

export const ArrowUpCircle = makePixelIcon('ArrowUpCircle', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [7, 4, 2, 8],
  [5, 6, 2, 2],
  [9, 6, 2, 2],
]);

export const ChevronDown = makePixelIcon('ChevronDown', [
  [2, 5, 2, 2],
  [4, 7, 2, 2],
  [6, 9, 4, 2],
  [10, 7, 2, 2],
  [12, 5, 2, 2],
]);

export const ChevronUp = makePixelIcon('ChevronUp', [
  [2, 9, 2, 2],
  [4, 7, 2, 2],
  [6, 5, 4, 2],
  [10, 7, 2, 2],
  [12, 9, 2, 2],
]);

export const ChevronLeft = makePixelIcon('ChevronLeft', [
  [9, 2, 2, 2],
  [7, 4, 2, 2],
  [5, 6, 2, 4],
  [7, 10, 2, 2],
  [9, 12, 2, 2],
]);

export const ChevronRight = makePixelIcon('ChevronRight', [
  [5, 2, 2, 2],
  [7, 4, 2, 2],
  [9, 6, 2, 4],
  [7, 10, 2, 2],
  [5, 12, 2, 2],
]);

/* ==================== CONTROLS & STATUS ==================== */
export const X = makePixelIcon('X', [
  [2, 2, 2, 2],
  [4, 4, 2, 2],
  [6, 6, 4, 4],
  [10, 4, 2, 2],
  [12, 2, 2, 2],
  [4, 10, 2, 2],
  [2, 12, 2, 2],
  [10, 10, 2, 2],
  [12, 12, 2, 2],
]);

export const XCircle = makePixelIcon('XCircle', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [5, 5, 2, 2],
  [9, 5, 2, 2],
  [7, 7, 2, 2],
  [5, 9, 2, 2],
  [9, 9, 2, 2],
]);

export const Check = makePixelIcon('Check', [
  [12, 3, 2, 2],
  [10, 5, 2, 2],
  [8, 7, 2, 2],
  [6, 9, 2, 3],
  [4, 8, 2, 3],
  [2, 7, 2, 2],
]);

export const CheckCircle2 = makePixelIcon('CheckCircle2', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [10, 5, 2, 2],
  [8, 7, 2, 2],
  [6, 9, 2, 2],
  [4, 7, 2, 2],
]);

export const Plus = makePixelIcon('Plus', [
  [7, 2, 2, 12],
  [2, 7, 12, 2],
]);

export const Minus = makePixelIcon('Minus', [
  [2, 7, 12, 2],
]);

export const Lock = makePixelIcon('Lock', [
  [5, 2, 6, 2],
  [4, 4, 2, 3],
  [10, 4, 2, 3],
  [2, 7, 12, 7],
  [7, 9, 2, 3, 0.25],
]);

export const Unlock = makePixelIcon('Unlock', [
  [5, 1, 6, 2],
  [10, 3, 2, 4],
  [4, 3, 2, 2],
  [2, 7, 12, 7],
  [7, 9, 2, 3, 0.25],
]);

export const Ban = makePixelIcon('Ban', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [4, 4, 2, 2],
  [6, 6, 2, 2],
  [8, 8, 2, 2],
  [10, 10, 2, 2],
]);

export const AlertTriangle = makePixelIcon('AlertTriangle', [
  [7, 1, 2, 3],
  [6, 4, 4, 2],
  [5, 6, 6, 2],
  [4, 8, 8, 2],
  [2, 10, 12, 3],
  [1, 13, 14, 2],
  [7, 6, 2, 4, 0.2],
  [7, 11, 2, 2, 0.2],
]);

export const Info = makePixelIcon('Info', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [7, 4, 2, 2],
  [7, 7, 2, 5],
]);

export const HelpCircle = makePixelIcon('HelpCircle', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [5, 4, 5, 2],
  [9, 6, 2, 2],
  [7, 7, 2, 2],
  [7, 10, 2, 2],
]);

export const Play = makePixelIcon('Play', [
  [4, 2, 2, 12],
  [6, 3, 2, 10],
  [8, 4, 2, 8],
  [10, 6, 2, 4],
  [12, 7, 2, 2],
]);

export const Pause = makePixelIcon('Pause', [
  [3, 2, 4, 12],
  [9, 2, 4, 12],
]);

export const FastForward = makePixelIcon('FastForward', [
  [2, 3, 2, 10],
  [4, 5, 2, 6],
  [6, 7, 2, 2],
  [8, 3, 2, 10],
  [10, 5, 2, 6],
  [12, 7, 2, 2],
]);

export const SkipForward = makePixelIcon('SkipForward', [
  [2, 3, 2, 10],
  [4, 5, 2, 6],
  [6, 6, 2, 4],
  [8, 7, 2, 2],
  [11, 3, 3, 10],
]);

export const RotateCcw = makePixelIcon('RotateCcw', [
  [5, 2, 7, 2],
  [11, 4, 2, 8],
  [5, 12, 7, 2],
  [3, 10, 2, 2],
  [2, 5, 4, 2],
  [3, 3, 2, 2],
  [5, 4, 2, 3],
]);

export const RefreshCw = makePixelIcon('RefreshCw', [
  [4, 2, 7, 2],
  [10, 4, 3, 2],
  [11, 1, 2, 4],
  [2, 4, 2, 5],
  [5, 12, 7, 2],
  [3, 10, 3, 2],
  [3, 11, 2, 4],
  [12, 7, 2, 5],
]);

export const Repeat = makePixelIcon('Repeat', [
  [3, 3, 9, 2],
  [11, 1, 2, 6],
  [2, 4, 2, 4],
  [4, 11, 9, 2],
  [3, 9, 2, 6],
  [12, 8, 2, 4],
]);

export const Search = makePixelIcon('Search', [
  [4, 2, 5, 2],
  [2, 4, 2, 5],
  [9, 4, 2, 5],
  [4, 9, 5, 2],
  [9, 9, 2, 2],
  [11, 11, 2, 2],
  [12, 12, 2, 2],
]);

export const ZoomIn = makePixelIcon('ZoomIn', [
  [4, 2, 5, 2],
  [2, 4, 2, 5],
  [9, 4, 2, 5],
  [4, 9, 5, 2],
  [6, 4, 1, 5],
  [4, 6, 5, 1],
  [9, 9, 2, 2],
  [11, 11, 3, 3],
]);

export const ZoomOut = makePixelIcon('ZoomOut', [
  [4, 2, 5, 2],
  [2, 4, 2, 5],
  [9, 4, 2, 5],
  [4, 9, 5, 2],
  [4, 6, 5, 1],
  [9, 9, 2, 2],
  [11, 11, 3, 3],
]);

export const Eye = makePixelIcon('Eye', [
  [4, 4, 8, 2],
  [2, 6, 2, 2],
  [12, 6, 2, 2],
  [1, 7, 2, 2],
  [13, 7, 2, 2],
  [2, 8, 2, 2],
  [12, 8, 2, 2],
  [4, 10, 8, 2],
  [6, 6, 4, 4],
  [7, 7, 1, 1, 0.25],
]);

export const EyeOff = makePixelIcon('EyeOff', [
  [4, 4, 8, 2, 0.6],
  [2, 6, 2, 4, 0.6],
  [12, 6, 2, 4, 0.6],
  [4, 10, 8, 2, 0.6],
  [6, 6, 4, 4, 0.6],
  [2, 2, 2, 2],
  [4, 4, 2, 2],
  [6, 6, 2, 2],
  [8, 8, 2, 2],
  [10, 10, 2, 2],
  [12, 12, 2, 2],
]);

export const Filter = makePixelIcon('Filter', [
  [1, 2, 14, 2],
  [3, 4, 10, 2],
  [5, 6, 6, 2],
  [6, 8, 4, 4],
  [7, 12, 2, 2],
]);

export const SlidersHorizontal = makePixelIcon('SlidersHorizontal', [
  [1, 3, 4, 2],
  [5, 2, 2, 4],
  [7, 3, 8, 2],
  [1, 7, 9, 2],
  [10, 6, 2, 4],
  [12, 7, 3, 2],
  [1, 11, 6, 2],
  [7, 10, 2, 4],
  [9, 11, 6, 2],
]);

export const Settings = makePixelIcon('Settings', [
  [6, 1, 4, 2],
  [6, 13, 4, 2],
  [1, 6, 2, 4],
  [13, 6, 2, 4],
  [3, 3, 2, 2],
  [11, 3, 2, 2],
  [3, 11, 2, 2],
  [11, 11, 2, 2],
  [4, 3, 8, 10],
  [3, 4, 10, 8],
  [6, 6, 4, 4, 0.15],
]);

export const Maximize2 = makePixelIcon('Maximize2', [
  [9, 2, 5, 2],
  [12, 2, 2, 5],
  [9, 5, 2, 2],
  [2, 9, 2, 5],
  [2, 12, 5, 2],
  [5, 9, 2, 2],
]);

export const Minimize2 = makePixelIcon('Minimize2', [
  [9, 5, 5, 2],
  [9, 2, 2, 5],
  [11, 3, 2, 2],
  [2, 9, 5, 2],
  [5, 9, 2, 5],
  [3, 11, 2, 2],
]);

export const Copy = makePixelIcon('Copy', [
  [5, 2, 9, 2],
  [12, 4, 2, 8],
  [5, 4, 2, 2],
  [2, 5, 8, 2],
  [2, 7, 2, 7],
  [8, 7, 2, 7],
  [2, 12, 8, 2],
]);

export const Save = makePixelIcon('Save', [
  [2, 2, 10, 2],
  [12, 4, 2, 10],
  [2, 2, 2, 12],
  [2, 12, 12, 2],
  [5, 2, 5, 4, 0.5],
  [5, 9, 6, 4],
]);

export const Trash2 = makePixelIcon('Trash2', [
  [5, 1, 6, 2],
  [2, 3, 12, 2],
  [3, 5, 10, 9],
  [5, 7, 1, 5, 0.25],
  [7.5, 7, 1, 5, 0.25],
  [10, 7, 1, 5, 0.25],
]);

export const LogIn = makePixelIcon('LogIn', [
  [8, 2, 6, 2],
  [12, 2, 2, 12],
  [8, 12, 6, 2],
  [2, 7, 8, 2],
  [6, 5, 2, 2],
  [6, 9, 2, 2],
]);

export const LogOut = makePixelIcon('LogOut', [
  [2, 2, 6, 2],
  [2, 2, 2, 12],
  [2, 12, 6, 2],
  [6, 7, 8, 2],
  [10, 5, 2, 2],
  [10, 9, 2, 2],
]);

export const Send = makePixelIcon('Send', [
  [1, 3, 14, 2],
  [11, 5, 4, 2],
  [9, 7, 4, 2],
  [7, 9, 4, 2],
  [5, 11, 4, 2],
  [3, 5, 4, 2],
  [1, 5, 3, 2],
]);

export const MessageSquare = makePixelIcon('MessageSquare', [
  [2, 2, 12, 2],
  [1, 4, 2, 7],
  [13, 4, 2, 7],
  [2, 10, 12, 2],
  [4, 12, 3, 2],
  [4, 14, 1, 1],
  [5, 6, 6, 2, 0.6],
]);

export const Volume2 = makePixelIcon('Volume2', [
  [2, 6, 3, 4],
  [5, 4, 2, 8],
  [7, 2, 2, 12],
  [10, 5, 2, 6],
  [13, 3, 2, 10],
]);

export const VolumeX = makePixelIcon('VolumeX', [
  [2, 6, 3, 4],
  [5, 4, 2, 8],
  [7, 2, 2, 12],
  [10, 5, 2, 2],
  [13, 5, 2, 2],
  [11.5, 7, 2, 2],
  [10, 9, 2, 2],
  [13, 9, 2, 2],
]);

export const Music = makePixelIcon('Music', [
  [6, 2, 7, 2],
  [6, 4, 2, 8],
  [11, 4, 2, 7],
  [3, 10, 5, 4],
  [9, 9, 4, 4],
]);

export const Disc3 = makePixelIcon('Disc3', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [6, 6, 4, 4],
  [7, 7, 2, 2, 0.2],
]);

/* ==================== RPG COMBAT & GEAR ==================== */
export const Swords = makePixelIcon('Swords', [
  [1, 1, 3, 2],
  [2, 2, 2, 2],
  [4, 4, 2, 2],
  [6, 6, 4, 4],
  [10, 10, 2, 2],
  [12, 12, 2, 2],
  [10, 13, 3, 2],
  [13, 10, 2, 3],
  [12, 1, 3, 2],
  [12, 2, 2, 2],
  [10, 4, 2, 2],
  [4, 10, 2, 2],
  [2, 12, 2, 2],
  [3, 13, 3, 2],
  [1, 10, 2, 3],
]);

export const Shield = makePixelIcon('Shield', [
  [3, 1, 10, 2],
  [2, 3, 12, 5],
  [3, 8, 10, 3],
  [5, 11, 6, 2],
  [7, 13, 2, 2],
  [5, 3, 2, 6, 0.3],
]);

export const ShieldAlert = makePixelIcon('ShieldAlert', [
  [3, 1, 10, 2],
  [2, 3, 12, 5],
  [3, 8, 10, 3],
  [5, 11, 6, 2],
  [7, 13, 2, 2],
  [7, 4, 2, 4, 0.2],
  [7, 9, 2, 2, 0.2],
]);

export const ShieldCheck = makePixelIcon('ShieldCheck', [
  [3, 1, 10, 2],
  [2, 3, 12, 5],
  [3, 8, 10, 3],
  [5, 11, 6, 2],
  [7, 13, 2, 2],
  [9, 5, 2, 2, 0.2],
  [7, 7, 2, 2, 0.2],
  [5, 6, 2, 2, 0.2],
]);

export const Crosshair = makePixelIcon('Crosshair', [
  [7, 1, 2, 4],
  [7, 11, 2, 4],
  [1, 7, 4, 2],
  [11, 7, 4, 2],
  [4, 3, 8, 2],
  [4, 11, 8, 2],
  [3, 4, 2, 8],
  [11, 4, 2, 8],
  [7, 7, 2, 2],
]);

export const Skull = makePixelIcon('Skull', [
  [4, 2, 8, 2],
  [2, 4, 12, 6],
  [4, 10, 8, 2],
  [5, 12, 2, 2],
  [9, 12, 2, 2],
  [4, 6, 2, 2, 0.15],
  [10, 6, 2, 2, 0.15],
  [7, 8, 2, 2, 0.15],
]);

export const Heart = makePixelIcon('Heart', [
  [2, 3, 4, 2],
  [10, 3, 4, 2],
  [1, 5, 14, 3],
  [2, 8, 12, 2],
  [4, 10, 8, 2],
  [6, 12, 4, 2],
  [7, 14, 2, 1],
]);

export const HeartPulse = makePixelIcon('HeartPulse', [
  [2, 3, 4, 2],
  [10, 3, 4, 2],
  [1, 5, 14, 3],
  [2, 8, 12, 2],
  [4, 10, 8, 2],
  [6, 12, 4, 2],
  [3, 7, 3, 1, 0.15],
  [6, 5, 1, 3, 0.15],
  [7, 7, 2, 2, 0.15],
  [9, 6, 1, 2, 0.15],
  [10, 7, 3, 1, 0.15],
]);

export const Flame = makePixelIcon('Flame', [
  [7, 1, 2, 2],
  [6, 3, 4, 2],
  [5, 5, 6, 2],
  [3, 7, 10, 4],
  [4, 11, 8, 2],
  [5, 13, 6, 2],
  [7, 8, 2, 4, 0.2],
]);

export const Zap = makePixelIcon('Zap', [
  [7, 1, 5, 2],
  [6, 3, 4, 2],
  [4, 5, 5, 2],
  [3, 7, 10, 2],
  [7, 9, 4, 2],
  [6, 11, 3, 2],
  [5, 13, 2, 2],
]);

export const Snowflake = makePixelIcon('Snowflake', [
  [7, 1, 2, 14],
  [1, 7, 14, 2],
  [3, 3, 2, 2],
  [5, 5, 2, 2],
  [9, 5, 2, 2],
  [11, 3, 2, 2],
  [3, 11, 2, 2],
  [5, 9, 2, 2],
  [9, 9, 2, 2],
  [11, 11, 2, 2],
]);

export const Sun = makePixelIcon('Sun', [
  [7, 1, 2, 2],
  [7, 13, 2, 2],
  [1, 7, 2, 2],
  [13, 7, 2, 2],
  [3, 3, 2, 2],
  [11, 3, 2, 2],
  [3, 11, 2, 2],
  [11, 11, 2, 2],
  [5, 5, 6, 6],
]);

export const Moon = makePixelIcon('Moon', [
  [6, 2, 5, 2],
  [4, 4, 4, 2],
  [3, 6, 4, 4],
  [4, 10, 4, 2],
  [6, 12, 6, 2],
  [10, 10, 3, 2],
  [11, 8, 2, 2],
]);

export const Sparkles = makePixelIcon('Sparkles', [
  [7, 1, 2, 12],
  [2, 6, 12, 2],
  [6, 5, 4, 4],
  [12, 2, 2, 2],
  [12, 11, 2, 2],
  [2, 11, 2, 2],
]);

export const Star = makePixelIcon('Star', [
  [7, 1, 2, 3],
  [6, 4, 4, 2],
  [1, 6, 14, 2],
  [3, 8, 10, 2],
  [4, 10, 8, 2],
  [3, 12, 3, 2],
  [10, 12, 3, 2],
]);

export const Crown = makePixelIcon('Crown', [
  [1, 4, 2, 8],
  [13, 4, 2, 8],
  [7, 3, 2, 5],
  [3, 6, 2, 4],
  [11, 6, 2, 4],
  [1, 8, 14, 4],
  [2, 12, 12, 2],
]);

export const Trophy = makePixelIcon('Trophy', [
  [4, 2, 8, 2],
  [2, 3, 2, 4],
  [12, 3, 2, 4],
  [4, 4, 8, 5],
  [6, 9, 4, 2],
  [7, 11, 2, 2],
  [4, 13, 8, 2],
]);

export const Award = makePixelIcon('Award', [
  [4, 1, 8, 2],
  [3, 3, 10, 6],
  [4, 9, 8, 2],
  [5, 11, 2, 4],
  [9, 11, 2, 4],
  [7, 12, 2, 2],
  [6, 4, 4, 3, 0.25],
]);

export const Gift = makePixelIcon('Gift', [
  [4, 1, 3, 2],
  [9, 1, 3, 2],
  [2, 4, 12, 3],
  [3, 7, 10, 7],
  [7, 3, 2, 11, 0.2],
]);

export const Egg = makePixelIcon('Egg', [
  [6, 1, 4, 2],
  [4, 3, 8, 3],
  [3, 6, 10, 5],
  [4, 11, 8, 2],
  [5, 13, 6, 2],
  [5, 4, 2, 2, 0.3],
]);

export const Gem = makePixelIcon('Gem', [
  [4, 2, 8, 2],
  [2, 4, 12, 3],
  [3, 7, 10, 2],
  [5, 9, 6, 2],
  [6, 11, 4, 2],
  [7, 13, 2, 2],
  [6, 4, 2, 3, 0.25],
]);

export const Coins = makePixelIcon('Coins', [
  [4, 2, 6, 2],
  [2, 4, 10, 3],
  [4, 7, 6, 2],
  [6, 7, 6, 2],
  [5, 9, 9, 3],
  [6, 12, 7, 2],
]);

export const Hammer = makePixelIcon('Hammer', [
  [5, 2, 8, 4],
  [3, 3, 3, 2],
  [7, 6, 2, 8],
  [6, 12, 4, 2],
]);

export const Anvil = makePixelIcon('Anvil', [
  [3, 4, 11, 3],
  [1, 5, 3, 2],
  [5, 7, 7, 3],
  [3, 10, 10, 3],
  [2, 12, 12, 2],
]);

export const Pickaxe = makePixelIcon('Pickaxe', [
  [5, 2, 6, 2],
  [11, 4, 3, 3],
  [3, 4, 3, 2],
  [8, 6, 2, 2],
  [6, 8, 2, 2],
  [4, 10, 2, 2],
  [2, 12, 2, 2],
]);

export const Gavel = makePixelIcon('Gavel', [
  [8, 1, 5, 3],
  [10, 4, 4, 2],
  [6, 3, 3, 3],
  [7, 6, 2, 2],
  [5, 8, 2, 2],
  [3, 10, 2, 2],
  [2, 13, 10, 2],
]);

export const FlaskConical = makePixelIcon('FlaskConical', [
  [5, 1, 6, 2],
  [6, 3, 4, 4],
  [4, 7, 8, 3],
  [2, 10, 12, 4],
  [5, 10, 6, 2, 0.3],
]);

export const Backpack = makePixelIcon('Backpack', [
  [5, 1, 6, 2],
  [3, 3, 10, 11],
  [1, 6, 2, 6],
  [13, 6, 2, 6],
  [5, 7, 6, 4, 0.25],
]);

export const Shirt = makePixelIcon('Shirt', [
  [4, 2, 8, 2],
  [1, 4, 4, 4],
  [11, 4, 4, 4],
  [4, 4, 8, 10],
  [6, 2, 4, 2, 0.2],
]);

export const ShoppingBag = makePixelIcon('ShoppingBag', [
  [5, 1, 6, 2],
  [4, 3, 2, 2],
  [10, 3, 2, 2],
  [2, 5, 12, 9],
  [5, 7, 2, 2, 0.2],
  [9, 7, 2, 2, 0.2],
]);

export const Package = makePixelIcon('Package', [
  [3, 2, 10, 2],
  [2, 4, 12, 10],
  [7, 2, 2, 6, 0.25],
  [2, 6, 12, 1, 0.25],
]);

export const PackageCheck = makePixelIcon('PackageCheck', [
  [3, 2, 10, 2],
  [2, 4, 12, 10],
  [9, 7, 2, 2, 0.2],
  [7, 9, 2, 2, 0.2],
  [5, 8, 2, 2, 0.2],
]);

export const PackageOpen = makePixelIcon('PackageOpen', [
  [1, 3, 4, 2],
  [11, 3, 4, 2],
  [3, 5, 10, 2],
  [2, 7, 12, 7],
  [7, 7, 2, 7, 0.25],
]);

export const Tag = makePixelIcon('Tag', [
  [2, 2, 6, 2],
  [2, 2, 2, 6],
  [4, 6, 2, 2],
  [6, 4, 2, 2],
  [6, 6, 4, 4],
  [8, 8, 4, 4],
  [10, 10, 4, 4],
]);

/* ==================== WORLD, MAP & TOWN ==================== */
export const Home = makePixelIcon('Home', [
  [7, 1, 2, 2],
  [5, 3, 6, 2],
  [3, 5, 10, 2],
  [1, 7, 14, 2],
  [3, 9, 10, 5],
  [6, 10, 4, 4, 0.2],
]);

export const Map = makePixelIcon('Map', [
  [1, 3, 5, 10],
  [6, 4, 4, 10],
  [10, 2, 5, 10],
  [5, 3, 1, 10, 0.2],
  [10, 3, 1, 10, 0.2],
]);

export const MapPin = makePixelIcon('MapPin', [
  [5, 1, 6, 2],
  [3, 3, 10, 6],
  [4, 9, 8, 2],
  [6, 11, 4, 2],
  [7, 13, 2, 2],
  [6, 4, 4, 4, 0.2],
]);

export const Compass = makePixelIcon('Compass', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [9, 4, 2, 3],
  [7, 6, 2, 4],
  [5, 9, 2, 3],
]);

export const Navigation = makePixelIcon('Navigation', [
  [12, 2, 2, 4],
  [9, 3, 3, 3],
  [6, 5, 5, 3],
  [2, 7, 8, 2],
  [7, 9, 3, 5],
  [10, 6, 2, 5],
]);

export const Anchor = makePixelIcon('Anchor', [
  [6, 1, 4, 3],
  [5, 4, 6, 2],
  [7, 6, 2, 7],
  [2, 9, 2, 3],
  [12, 9, 2, 3],
  [4, 11, 8, 2],
  [6, 13, 4, 2],
]);

export const Ship = makePixelIcon('Ship', [
  [7, 1, 2, 8],
  [4, 3, 4, 5],
  [9, 4, 3, 4],
  [2, 9, 12, 3],
  [3, 12, 10, 2],
  [1, 14, 14, 1],
]);

export const Mountain = makePixelIcon('Mountain', [
  [7, 3, 2, 3],
  [5, 6, 6, 2],
  [4, 8, 8, 2],
  [2, 10, 12, 2],
  [1, 12, 14, 2],
]);

export const Orbit = makePixelIcon('Orbit', [
  [6, 6, 4, 4],
  [2, 3, 4, 2],
  [10, 11, 4, 2],
  [4, 1, 6, 2],
  [6, 13, 6, 2],
  [12, 2, 2, 2],
  [2, 12, 2, 2],
]);

export const PawPrint = makePixelIcon('PawPrint', [
  [2, 5, 3, 3],
  [5, 2, 3, 3],
  [8, 2, 3, 3],
  [11, 5, 3, 3],
  [4, 8, 8, 4],
  [5, 12, 6, 2],
]);

/* ==================== BOOKS, UI, CHARTS & SOCIAL ==================== */
export const BookOpen = makePixelIcon('BookOpen', [
  [1, 3, 6, 9],
  [9, 3, 6, 9],
  [7, 4, 2, 9],
  [2, 12, 12, 2],
]);

export const ScrollText = makePixelIcon('ScrollText', [
  [3, 1, 11, 2],
  [3, 3, 9, 10],
  [2, 12, 10, 3],
  [12, 3, 2, 2],
  [5, 5, 5, 1, 0.25],
  [5, 8, 5, 1, 0.25],
  [5, 10, 3, 1, 0.25],
]);

export const Lightbulb = makePixelIcon('Lightbulb', [
  [5, 1, 6, 2],
  [3, 3, 10, 5],
  [4, 8, 8, 2],
  [5, 10, 6, 2],
  [6, 13, 4, 2],
]);

export const Layers = makePixelIcon('Layers', [
  [3, 2, 10, 3],
  [2, 6, 12, 2],
  [2, 10, 12, 2],
  [4, 13, 8, 2],
]);

export const LayoutGrid = makePixelIcon('LayoutGrid', [
  [2, 2, 5, 5],
  [9, 2, 5, 5],
  [2, 9, 5, 5],
  [9, 9, 5, 5],
]);

export const List = makePixelIcon('List', [
  [2, 3, 2, 2],
  [5, 3, 9, 2],
  [2, 7, 2, 2],
  [5, 7, 9, 2],
  [2, 11, 2, 2],
  [5, 11, 9, 2],
]);

export const ListOrdered = makePixelIcon('ListOrdered', [
  [2, 2, 2, 4],
  [6, 3, 8, 2],
  [2, 7, 3, 2],
  [6, 7, 8, 2],
  [2, 11, 3, 2],
  [6, 11, 8, 2],
]);

export const ListTree = makePixelIcon('ListTree', [
  [2, 2, 2, 11],
  [4, 3, 10, 2],
  [4, 7, 10, 2],
  [4, 11, 10, 2],
]);

export const BarChart3 = makePixelIcon('BarChart3', [
  [2, 8, 3, 6],
  [6.5, 4, 3, 10],
  [11, 2, 3, 12],
  [1, 14, 14, 1],
]);

export const TrendingUp = makePixelIcon('TrendingUp', [
  [10, 3, 5, 2],
  [13, 3, 2, 5],
  [9, 6, 3, 2],
  [7, 8, 3, 2],
  [4, 6, 3, 2],
  [2, 9, 3, 2],
  [1, 11, 2, 2],
]);

export const Clock = makePixelIcon('Clock', [
  [4, 1, 8, 2],
  [2, 3, 2, 2],
  [12, 3, 2, 2],
  [1, 5, 2, 6],
  [13, 5, 2, 6],
  [2, 11, 2, 2],
  [12, 11, 2, 2],
  [4, 13, 8, 2],
  [7, 4, 2, 4],
  [7, 7, 4, 2],
]);

export const Timer = makePixelIcon('Timer', [
  [6, 1, 4, 2],
  [4, 3, 8, 2],
  [2, 5, 2, 6],
  [12, 5, 2, 6],
  [4, 12, 8, 2],
  [7, 5, 2, 4],
  [9, 7, 2, 2],
]);

export const History = makePixelIcon('History', [
  [5, 2, 7, 2],
  [11, 4, 2, 8],
  [5, 12, 7, 2],
  [3, 10, 2, 2],
  [2, 5, 4, 2],
  [3, 3, 2, 2],
  [7, 5, 2, 4],
  [7, 8, 3, 2],
]);

export const Infinity = makePixelIcon('Infinity', [
  [2, 5, 4, 2],
  [1, 7, 2, 2],
  [2, 9, 4, 2],
  [5, 7, 2, 2],
  [7, 6, 2, 4],
  [9, 7, 2, 2],
  [10, 5, 4, 2],
  [13, 7, 2, 2],
  [10, 9, 4, 2],
]);

export const Users = makePixelIcon('Users', [
  [4, 3, 4, 4],
  [2, 8, 8, 5],
  [10, 4, 3, 3],
  [11, 8, 4, 5],
]);

export const Handshake = makePixelIcon('Handshake', [
  [1, 5, 4, 5],
  [11, 5, 4, 5],
  [5, 4, 6, 2],
  [4, 6, 8, 4],
  [5, 10, 6, 2],
  [7, 8, 2, 2, 0.25],
]);

export const Bot = makePixelIcon('Bot', [
  [7, 1, 2, 2],
  [3, 4, 10, 8],
  [1, 7, 2, 3],
  [13, 7, 2, 3],
  [5, 6, 2, 2, 0.2],
  [9, 6, 2, 2, 0.2],
  [5, 9, 6, 1, 0.2],
  [5, 12, 6, 2],
]);
