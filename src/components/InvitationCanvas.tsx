import React from 'react';
import type {
  HostTier,
  IllustrationStyle,
  InvitationLayout,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white line art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#64748B]'],
  },
  {
    id: 'arctic-teal',
    name: 'Arctic Teal',
    description: 'Deep winter teal with festive penguin & snow accents',
    isPro: true,
    swatchClasses: ['bg-[#0B6B7F]', 'bg-[#FFFFFF]', 'bg-[#D62828]'],
  },
  {
    id: 'winter-berry',
    name: 'Winter Berry',
    description: 'Cozy cranberry red with warm cream & gold accents',
    isPro: true,
    swatchClasses: ['bg-[#7C1D38]', 'bg-[#FFFBF4]', 'bg-[#E3AE52]'],
  },
  {
    id: 'midnight-frost',
    name: 'Midnight Frost',
    description: 'Starry winter navy with glacier blue & champagne',
    isPro: true,
    swatchClasses: ['bg-[#142442]', 'bg-[#7DD3FC]', 'bg-[#E2B866]'],
  },
];

interface InvitationPalette {
  isInkSaver: boolean;
  sheetBg: string;
  cardBg: string;
  cardBorder: string | null;
  innerBorder: string | null;
  introText: string;
  headlineText: string;
  accentText: string;
  snowStroke: string;
  snowDotFill: string;
  ribbonBg: string;
  ribbonStroke: string | null;
  ribbonText: string;
  detailPrimary: string;
  detailSecondary: string;
  closingText: string;
  noteText: string;
  dividerStroke: string;
  cutLineStroke: string;
  penguinBodyFill: string;
  penguinBodyStroke: string;
  penguinBellyFill: string;
  penguinFaceStroke: string;
  penguinBeakFill: string;
  penguinGear1: string; // Left penguin earmuffs & scarf
  penguinGear1Dark: string;
  penguinGear2: string; // Center penguin beanie & boots
  penguinGear2Trim: string;
  penguinGear3: string; // Right penguin ski goggles, scarf & boots
  penguinGear3Lens: string;
  penguinGear3Highlight: string;
}

const THEME_PALETTES: Record<ThemeId, InvitationPalette> = {
  'ink-saver': {
    isInkSaver: true,
    sheetBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    cardBorder: '#1E293B',
    innerBorder: '#CBD5E1',
    introText: '#334155',
    headlineText: '#0F172A',
    accentText: '#1E293B',
    snowStroke: '#475569',
    snowDotFill: '#94A3B8',
    ribbonBg: '#FFFFFF',
    ribbonStroke: '#0F172A',
    ribbonText: '#0F172A',
    detailPrimary: '#0F172A',
    detailSecondary: '#334155',
    closingText: '#0F172A',
    noteText: '#475569',
    dividerStroke: '#334155',
    cutLineStroke: '#94A3B8',
    penguinBodyFill: '#F1F5F9',
    penguinBodyStroke: '#0F172A',
    penguinBellyFill: '#FFFFFF',
    penguinFaceStroke: '#0F172A',
    penguinBeakFill: '#334155',
    penguinGear1: '#1E293B',
    penguinGear1Dark: '#0F172A',
    penguinGear2: '#FFFFFF',
    penguinGear2Trim: '#0F172A',
    penguinGear3: '#E2E8F0',
    penguinGear3Lens: '#FFFFFF',
    penguinGear3Highlight: '#94A3B8',
  },
  'arctic-teal': {
    isInkSaver: false,
    sheetBg: '#FFFFFF',
    cardBg: '#0B6B7F',
    cardBorder: null,
    innerBorder: null,
    introText: '#FFFFFF',
    headlineText: '#FFFFFF',
    accentText: '#FFFFFF',
    snowStroke: '#FFFFFF',
    snowDotFill: '#FFFFFF',
    ribbonBg: '#FFFFFF',
    ribbonStroke: null,
    ribbonText: '#0B6B7F',
    detailPrimary: '#FFFFFF',
    detailSecondary: '#E6F5F8',
    closingText: '#FFFFFF',
    noteText: '#D8EEF3',
    dividerStroke: '#8AD0DF',
    cutLineStroke: '#64748B',
    penguinBodyFill: '#231F20',
    penguinBodyStroke: '#231F20',
    penguinBellyFill: '#FFFFFF',
    penguinFaceStroke: '#231F20',
    penguinBeakFill: '#F59E0B',
    penguinGear1: '#C81E2B',
    penguinGear1Dark: '#991B1B',
    penguinGear2: '#23A6D5',
    penguinGear2Trim: '#E0F7FF',
    penguinGear3: '#F59E0B',
    penguinGear3Lens: '#FBBF24',
    penguinGear3Highlight: '#FEF3C7',
  },
  'winter-berry': {
    isInkSaver: false,
    sheetBg: '#FFFFFF',
    cardBg: '#7C1D38',
    cardBorder: null,
    innerBorder: null,
    introText: '#FFF8EE',
    headlineText: '#FFFDF9',
    accentText: '#F6D38A',
    snowStroke: '#FCE8D5',
    snowDotFill: '#F9DEC9',
    ribbonBg: '#FFFBF4',
    ribbonStroke: null,
    ribbonText: '#7C1D38',
    detailPrimary: '#FFFDF9',
    detailSecondary: '#FBE8EE',
    closingText: '#F6D38A',
    noteText: '#F4D5DF',
    dividerStroke: '#E3AE52',
    cutLineStroke: '#64748B',
    penguinBodyFill: '#261C1E',
    penguinBodyStroke: '#261C1E',
    penguinBellyFill: '#FFFDF9',
    penguinFaceStroke: '#261C1E',
    penguinBeakFill: '#E89B2D',
    penguinGear1: '#1E6B52',
    penguinGear1Dark: '#144D3B',
    penguinGear2: '#E3AE52',
    penguinGear2Trim: '#FFFBF4',
    penguinGear3: '#D97736',
    penguinGear3Lens: '#F2A65A',
    penguinGear3Highlight: '#FFF3E0',
  },
  'midnight-frost': {
    isInkSaver: false,
    sheetBg: '#FFFFFF',
    cardBg: '#142442',
    cardBorder: null,
    innerBorder: null,
    introText: '#DBEAFE',
    headlineText: '#F8FAFC',
    accentText: '#7DD3FC',
    snowStroke: '#BAE6FD',
    snowDotFill: '#E0F2FE',
    ribbonBg: '#F8FAFC',
    ribbonStroke: null,
    ribbonText: '#142442',
    detailPrimary: '#F8FAFC',
    detailSecondary: '#DBEAFE',
    closingText: '#E2B866',
    noteText: '#CBD5E1',
    dividerStroke: '#7DD3FC',
    cutLineStroke: '#64748B',
    penguinBodyFill: '#1B2230',
    penguinBodyStroke: '#1B2230',
    penguinBellyFill: '#F8FAFC',
    penguinFaceStroke: '#1B2230',
    penguinBeakFill: '#F59E0B',
    penguinGear1: '#C53030',
    penguinGear1Dark: '#9B2C2C',
    penguinGear2: '#38BDF8',
    penguinGear2Trim: '#F0F9FF',
    penguinGear3: '#E2B866',
    penguinGear3Lens: '#F3D08A',
    penguinGear3Highlight: '#FEF9E7',
  },
};

const SERIF_FONT = '"Times", Georgia, serif';
const SANS_FONT = '"Helvetica", Arial, sans-serif';

const CARD_W = 360;
const CARD_H = 504;

export interface InvitationContent {
  introText: string;
  headline: string;
  accentTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  rsvpInfo: string;
  closingMessage: string;
  footerNote: string;
}

export interface InvitationCanvasProps {
  content: InvitationContent;
  layout: InvitationLayout;
  illustration: IllustrationStyle;
  showCutLines: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function fitFontSize(
  text: string,
  maxWidth: number,
  baseSize: number,
  minSize: number,
  charWidthFactor = 0.56
): number {
  const len = Math.max(1, text.length);
  const estimated = len * baseSize * charWidthFactor;
  if (estimated <= maxWidth) {
    return baseSize;
  }
  return Math.max(minSize, Number(((maxWidth / (len * charWidthFactor))).toFixed(2)));
}

function charArcWeight(ch: string): number {
  if (ch === ' ') return 0.46;
  if ('ilIftjr.,!\':;'.includes(ch)) return 0.52;
  if ('mwMW'.includes(ch)) return 1.32;
  if (ch >= 'A' && ch <= 'Z') return 1.08;
  return 0.88;
}

interface ArchedTextProps {
  text: string;
  cx: number;
  apexY: number;
  radius: number;
  fontSize: number;
  fill: string;
}

function ArchedIntroText({ text, cx, apexY, radius, fontSize, fill }: ArchedTextProps) {
  const cleaned = text.trim();
  if (!cleaned) return null;

  const chars = Array.from(cleaned);
  const weights = chars.map(charArcWeight);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  const unitWidth = fontSize * 0.62;
  const totalArcLen = totalWeight * unitWidth;
  const totalAngle = Math.min(1.02, totalArcLen / radius);
  const startAngle = -totalAngle / 2;
  const circleCenterY = apexY + radius;

  let cursor = 0;

  return (
    <g>
      {chars.map((ch, idx) => {
        const w = weights[idx];
        const midFraction = (cursor + w / 2) / totalWeight;
        cursor += w;
        const angleRad = startAngle + midFraction * totalAngle;
        const x = cx + radius * Math.sin(angleRad);
        const y = circleCenterY - radius * Math.cos(angleRad);
        const angleDeg = (angleRad * 180) / Math.PI;

        if (ch === ' ') {
          return null;
        }

        return (
          <text
            key={`${idx}-${ch}`}
            x={Number(x.toFixed(2))}
            y={Number(y.toFixed(2))}
            fill={fill}
            fontFamily={SERIF_FONT}
            fontSize={fontSize}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
            transform={`rotate(${angleDeg.toFixed(2)}, ${x.toFixed(2)}, ${y.toFixed(2)})`}
          >
            {ch}
          </text>
        );
      })}
    </g>
  );
}

interface SnowflakeProps {
  x: number;
  y: number;
  r: number;
  color: string;
  strokeWidth?: number;
  rotateDeg?: number;
}

function VectorSnowflake({
  x,
  y,
  r,
  color,
  strokeWidth = 1.4,
  rotateDeg = 0,
}: SnowflakeProps) {
  const arms = [0, 60, 120, 180, 240, 300];
  const innerBranchY = -r * 0.45;
  const outerBranchY = -r * 0.74;
  const innerSpan = r * 0.24;
  const outerSpan = r * 0.19;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotateDeg})`}>
      {arms.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={-r}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <polyline
            points={`${-innerSpan},${innerBranchY - innerSpan * 0.75} 0,${innerBranchY} ${innerSpan},${innerBranchY - innerSpan * 0.75}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth * 0.85}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={`${-outerSpan},${outerBranchY - outerSpan * 0.75} 0,${outerBranchY} ${outerSpan},${outerBranchY - outerSpan * 0.75}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth * 0.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <circle cx={0} cy={0} r={strokeWidth * 1.15} fill={color} />
    </g>
  );
}

const SNOWFLAKE_POSITIONS: Array<{ x: number; y: number; r: number; rot: number }> = [
  { x: 46, y: 42, r: 13.5, rot: 14 },
  { x: 302, y: 54, r: 14, rot: 22 },
  { x: 34, y: 158, r: 15, rot: 8 },
  { x: 318, y: 176, r: 15.5, rot: 18 },
  { x: 14, y: 278, r: 13, rot: 5 },
  { x: 344, y: 288, r: 14.5, rot: 12 },
  { x: 34, y: 326, r: 7.5, rot: 26 },
  { x: 324, y: 334, r: 7.5, rot: 15 },
  { x: 32, y: 444, r: 15.5, rot: 10 },
  { x: 326, y: 462, r: 15, rot: 20 },
];

const SNOW_DOT_POSITIONS: Array<{ x: number; y: number; r: number }> = [
  { x: 18, y: 22, r: 1.5 },
  { x: 70, y: 18, r: 1.9 },
  { x: 96, y: 38, r: 1.3 },
  { x: 26, y: 74, r: 1.4 },
  { x: 84, y: 66, r: 1.2 },
  { x: 264, y: 22, r: 1.8 },
  { x: 286, y: 14, r: 1.2 },
  { x: 334, y: 28, r: 1.6 },
  { x: 276, y: 62, r: 1.5 },
  { x: 342, y: 76, r: 1.2 },
  { x: 22, y: 112, r: 1.3 },
  { x: 58, y: 116, r: 1.6 },
  { x: 306, y: 118, r: 1.7 },
  { x: 344, y: 134, r: 1.2 },
  { x: 66, y: 186, r: 1.4 },
  { x: 294, y: 152, r: 1.2 },
  { x: 336, y: 218, r: 1.5 },
  { x: 24, y: 218, r: 1.3 },
  { x: 52, y: 368, r: 1.4 },
  { x: 18, y: 394, r: 1.7 },
  { x: 340, y: 374, r: 1.5 },
  { x: 304, y: 392, r: 1.2 },
  { x: 72, y: 422, r: 1.3 },
  { x: 288, y: 428, r: 1.6 },
  { x: 94, y: 458, r: 1.8 },
  { x: 266, y: 472, r: 1.7 },
  { x: 64, y: 486, r: 1.4 },
  { x: 124, y: 488, r: 1.2 },
  { x: 224, y: 486, r: 1.3 },
  { x: 294, y: 492, r: 1.5 },
  { x: 18, y: 484, r: 1.4 },
  { x: 346, y: 484, r: 1.3 },
];

function PenguinsTrio({ palette }: { palette: InvitationPalette }) {
  const bodyStrokeWidth = palette.isInkSaver ? 1.8 : 0.8;
  const gearStroke = palette.isInkSaver ? '#0F172A' : 'none';
  const gearStrokeW = palette.isInkSaver ? 1.3 : 0;

  return (
    <g>
      {/* LEFT PENGUIN: Earmuffs & Scarf */}
      <g transform="translate(88, 260)">
        {/* Feet */}
        <ellipse
          cx={-26}
          cy={38}
          rx={11}
          ry={5.5}
          fill={palette.penguinBeakFill}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(-18, -26, 38)"
        />
        <ellipse
          cx={16}
          cy={43}
          rx={11}
          ry={5.5}
          fill={palette.penguinBeakFill}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(14, 16, 43)"
        />

        {/* Flippers */}
        <ellipse
          cx={-34}
          cy={12}
          rx={10}
          ry={6}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
          transform="rotate(34, -34, 12)"
        />
        <ellipse
          cx={32}
          cy={14}
          rx={10}
          ry={6}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
          transform="rotate(-28, 32, 14)"
        />

        {/* Head & Body */}
        <ellipse
          cx={0}
          cy={2}
          rx={35}
          ry={40}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
        />

        {/* White Face & Belly */}
        <path
          d="M 0,-18 C -7,-28 -25,-26 -26,-9 C -27,2 -21,8 -21,15 C -23,31 -14,38 0,38 C 14,38 23,31 21,15 C 21,8 27,2 26,-9 C 25,-26 7,-28 0,-18 Z"
          fill={palette.penguinBellyFill}
          stroke={palette.isInkSaver ? '#CBD5E1' : 'none'}
          strokeWidth={palette.isInkSaver ? 0.9 : 0}
        />

        {/* Happy Curved Eyes */}
        <path
          d="M -17,-9 Q -11,-14 -5,-9"
          fill="none"
          stroke={palette.penguinFaceStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <path
          d="M 5,-9 Q 11,-14 17,-9"
          fill="none"
          stroke={palette.penguinFaceStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />

        {/* Beak */}
        <ellipse
          cx={0}
          cy={-2.5}
          rx={6.8}
          ry={3.8}
          fill={palette.penguinBeakFill}
        />

        {/* Earmuffs Band & Cups */}
        <path
          d="M -31,-14 C -30,-38 30,-38 31,-14"
          fill="none"
          stroke={palette.penguinGear1}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <ellipse
          cx={-34}
          cy={-11}
          rx={7}
          ry={11}
          fill={palette.penguinGear1}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(14, -34, -11)"
        />
        <ellipse
          cx={34}
          cy={-11}
          rx={7}
          ry={11}
          fill={palette.penguinGear1}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(-14, 34, -11)"
        />

        {/* Cozy Scarf Wrap & Tail */}
        <path
          d="M -26,9 C -14,16 14,16 26,9 L 24,19 C 12,25 -12,25 -24,19 Z"
          fill={palette.penguinGear1}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
        />
        <path
          d="M -18,17 L -5,19 L -9,37 C -10,39 -19,38 -20,35 Z"
          fill={palette.penguinGear1}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
        />
        <line
          x1={-17}
          y1={19}
          x2={-6}
          y2={20}
          stroke={palette.penguinGear1Dark}
          strokeWidth={1.2}
        />
      </g>

      {/* CENTER PENGUIN: Knit Beanie & Winter Boots */}
      <g transform="translate(180, 256)">
        {/* Winter Boots */}
        <ellipse
          cx={-22}
          cy={48}
          rx={14}
          ry={6.5}
          fill={palette.penguinGear2}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(10, -22, 48)"
        />
        <ellipse
          cx={22}
          cy={48}
          rx={14}
          ry={6.5}
          fill={palette.penguinGear2}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(-10, 22, 48)"
        />

        {/* Waving Left Flipper & Right Flipper */}
        <ellipse
          cx={-31}
          cy={14}
          rx={12}
          ry={6}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
          transform="rotate(38, -31, 14)"
        />
        <ellipse
          cx={28}
          cy={22}
          rx={10}
          ry={5.5}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
          transform="rotate(-24, 28, 22)"
        />

        {/* Body & Head */}
        <ellipse
          cx={0}
          cy={10}
          rx={31}
          ry={38}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
        />
        <circle
          cx={0}
          cy={-11}
          r={27}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
        />

        {/* White Face & Belly */}
        <path
          d="M 0,-18 C -7,-29 -24,-25 -24,-8 C -24,3 -16,9 -18,20 C -20,35 -12,44 0,44 C 12,44 20,35 18,20 C 16,9 24,3 24,-8 C 24,-25 7,-29 0,-18 Z"
          fill={palette.penguinBellyFill}
          stroke={palette.isInkSaver ? '#CBD5E1' : 'none'}
          strokeWidth={palette.isInkSaver ? 0.9 : 0}
        />

        {/* Happy Curved Eyes */}
        <path
          d="M -15,-7 Q -10,-12 -5,-7"
          fill="none"
          stroke={palette.penguinFaceStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <path
          d="M 5,-7 Q 10,-12 15,-7"
          fill="none"
          stroke={palette.penguinFaceStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />

        {/* Beak */}
        <ellipse
          cx={0}
          cy={-1.5}
          rx={6.5}
          ry={3.6}
          fill={palette.penguinBeakFill}
        />

        {/* Pom-Pom & Knit Beanie */}
        <circle
          cx={10}
          cy={-53}
          r={9}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
        />
        <path
          d="M -29,-19 C -28,-48 24,-55 32,-20 C 33,-15 31,-11 28,-11 C 14,-24 -12,-27 -27,-14 C -29,-13 -29,-16 -29,-19 Z"
          fill={palette.penguinGear2}
          stroke={palette.isInkSaver ? '#0F172A' : 'none'}
          strokeWidth={palette.isInkSaver ? 1.4 : 0}
        />
        {/* Beanie Knit Chevron Pattern */}
        <polyline
          points="-22,-31 -15,-36 -8,-30 -1,-36 6,-30 13,-35 20,-29 26,-32"
          fill="none"
          stroke={palette.penguinGear2Trim}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Beanie Cuff Ribbing Line */}
        <path
          d="M -27,-21 C -10,-32 14,-30 30,-17"
          fill="none"
          stroke={palette.penguinGear2Trim}
          strokeWidth={1.3}
          strokeDasharray="3 2.5"
          strokeLinecap="round"
        />
      </g>

      {/* RIGHT PENGUIN: Ski Goggles, Scarf & Boots */}
      <g transform="translate(272, 260)">
        {/* Boots */}
        <ellipse
          cx={-18}
          cy={45}
          rx={14}
          ry={6.5}
          fill={palette.penguinGear3}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(8, -18, 45)"
        />
        <ellipse
          cx={18}
          cy={45}
          rx={14}
          ry={6.5}
          fill={palette.penguinGear3}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
          transform="rotate(-8, 18, 45)"
        />

        {/* Plump Body & Head */}
        <ellipse
          cx={0}
          cy={8}
          rx={32}
          ry={36}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
        />
        <ellipse
          cx={0}
          cy={-11}
          rx={32}
          ry={25}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
        />

        {/* White Face & Belly */}
        <path
          d="M 0,-18 C -7,-27 -24,-24 -25,-8 C -25,2 -19,8 -20,18 C -21,33 -12,40 0,40 C 12,40 21,33 20,18 C 19,8 25,2 25,-8 C 24,-24 7,-27 0,-18 Z"
          fill={palette.penguinBellyFill}
          stroke={palette.isInkSaver ? '#CBD5E1' : 'none'}
          strokeWidth={palette.isInkSaver ? 0.9 : 0}
        />

        {/* Happy Curved Eyes */}
        <path
          d="M -15,-7 Q -10,-12 -5,-7"
          fill="none"
          stroke={palette.penguinFaceStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />
        <path
          d="M 5,-7 Q 10,-12 15,-7"
          fill="none"
          stroke={palette.penguinFaceStroke}
          strokeWidth={2}
          strokeLinecap="round"
        />

        {/* Beak */}
        <ellipse
          cx={0}
          cy={-1.5}
          rx={6.5}
          ry={3.6}
          fill={palette.penguinBeakFill}
        />

        {/* Scarf Wrapped Under Chin */}
        <path
          d="M -25,10 C -11,16 11,16 25,10 L 24,20 C 10,25 -10,25 -24,20 Z"
          fill={palette.penguinGear3}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
        />
        <rect
          x={-16}
          y={16}
          width={28}
          height={8.5}
          rx={4}
          fill={palette.penguinGear3Lens}
          stroke={gearStroke}
          strokeWidth={gearStrokeW}
        />

        {/* Tucked Flippers Hugging Scarf */}
        <ellipse
          cx={-21}
          cy={18}
          rx={12}
          ry={5.5}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
          transform="rotate(14, -21, 18)"
        />
        <ellipse
          cx={21}
          cy={18}
          rx={12}
          ry={5.5}
          fill={palette.penguinBodyFill}
          stroke={palette.penguinBodyStroke}
          strokeWidth={bodyStrokeWidth}
          transform="rotate(-14, 21, 18)"
        />

        {/* Retro Ski Goggles on Forehead */}
        <path
          d="M -27,-34 C -10,-39 10,-39 27,-34 C 31,-33 32,-28 30,-20 C 29,-14 24,-12 16,-13 C 9,-14 5,-19 0,-19 C -5,-19 -9,-14 -16,-13 C -24,-12 -29,-14 -30,-20 C -32,-28 -31,-33 -27,-34 Z"
          fill={palette.penguinGear3}
          stroke={palette.isInkSaver ? '#0F172A' : 'none'}
          strokeWidth={palette.isInkSaver ? 1.5 : 0}
        />
        <path
          d="M -23,-30 C -9,-34 9,-34 23,-30 C 26,-29 26,-24 25,-20 C 24,-17 20,-16 15,-17 C 9,-18 5,-22 0,-22 C -5,-22 -9,-18 -15,-17 C -20,-16 -24,-17 -25,-20 C -26,-24 -26,-29 -23,-30 Z"
          fill={palette.penguinGear3Lens}
          stroke={palette.isInkSaver ? '#334155' : 'none'}
          strokeWidth={palette.isInkSaver ? 0.9 : 0}
        />
        {/* Subtle Visor Highlight */}
        <path
          d="M -18,-28 C -8,-30 4,-30 14,-28"
          fill="none"
          stroke={palette.penguinGear3Highlight}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function SnowflakeCenterpiece({ palette }: { palette: InvitationPalette }) {
  return (
    <g>
      <VectorSnowflake
        x={180}
        y={254}
        r={42}
        color={palette.snowStroke}
        strokeWidth={2}
        rotateDeg={0}
      />
      <VectorSnowflake
        x={104}
        y={258}
        r={22}
        color={palette.snowStroke}
        strokeWidth={1.5}
        rotateDeg={18}
      />
      <VectorSnowflake
        x={256}
        y={258}
        r={22}
        color={palette.snowStroke}
        strokeWidth={1.5}
        rotateDeg={12}
      />
      <circle cx={142} cy={226} r={2.2} fill={palette.snowDotFill} />
      <circle cx={218} cy={226} r={2.2} fill={palette.snowDotFill} />
      <circle cx={142} cy={286} r={2} fill={palette.snowDotFill} />
      <circle cx={218} cy={286} r={2} fill={palette.snowDotFill} />
    </g>
  );
}

function MinimalOrnament({ palette }: { palette: InvitationPalette }) {
  return (
    <g>
      <line
        x1={84}
        y1={244}
        x2={154}
        y2={244}
        stroke={palette.dividerStroke}
        strokeWidth={0.9}
      />
      <polygon
        points="180,234 185,244 180,254 175,244"
        fill="none"
        stroke={palette.dividerStroke}
        strokeWidth={1.1}
      />
      <circle cx={180} cy={244} r={2} fill={palette.dividerStroke} />
      <circle cx={164} cy={244} r={1.4} fill={palette.dividerStroke} />
      <circle cx={196} cy={244} r={1.4} fill={palette.dividerStroke} />
      <line
        x1={206}
        y1={244}
        x2={276}
        y2={244}
        stroke={palette.dividerStroke}
        strokeWidth={0.9}
      />
    </g>
  );
}

interface InvitationCardArtProps {
  content: InvitationContent;
  illustration: IllustrationStyle;
  palette: InvitationPalette;
  cardWidth?: number;
  cardHeight?: number;
}

function InvitationCardArt({
  content,
  illustration,
  palette,
  cardWidth = CARD_W,
  cardHeight = CARD_H,
}: InvitationCardArtProps) {
  const introText = clampText(content.introText || 'You are invited to our', 40);
  const headline = clampText(content.headline || 'WINTER', 20).toUpperCase();
  const accentTitle = clampText(content.accentTitle || 'party', 24);
  const eventDate = clampText(content.eventDate || 'DECEMBER 20TH, 2026', 34).toUpperCase();
  const eventTime = clampText(content.eventTime || 'Starts at 8:00 PM', 36);
  const eventLocation = clampText(
    content.eventLocation || '123 Frosty Lane, Snowville, CO 80424',
    64
  );
  const rsvpInfo = clampText(content.rsvpInfo || 'RSVP at (555) 234-5678', 48);
  const closingMessage = clampText(
    content.closingMessage || "Let's Celebrate Together!",
    44
  );
  const footerNote = clampText(content.footerNote, 52);

  const scale = Math.min(cardWidth / CARD_W, cardHeight / CARD_H);
  const offsetX = (cardWidth - CARD_W * scale) / 2;
  const offsetY = (cardHeight - CARD_H * scale) / 2;

  const isMinimal = illustration === 'minimal';
  const showAmbientSnow = illustration !== 'minimal';

  const introSize = fitFontSize(introText, 168, 13.5, 9.5, 0.56);
  const headlineSize = fitFontSize(headline, 286, 54, 24, 0.72);
  const accentSize = fitFontSize(accentTitle, 260, 42, 22, 0.52);
  const dateSize = fitFontSize(eventDate, 226, 17, 10.5, 0.65);
  const timeSize = fitFontSize(eventTime, 280, 13.5, 10, 0.54);
  const locationSize = fitFontSize(eventLocation, 294, 12.5, 9, 0.52);
  const rsvpSize = fitFontSize(rsvpInfo, 284, 12.5, 9.5, 0.52);
  const closingSize = fitFontSize(closingMessage, 286, 22, 13, 0.48);
  const noteSize = fitFontSize(footerNote, 280, 10.5, 8.5, 0.52);

  // Subtle vertical shift in minimal mode for poised editorial balance
  const headlineY = isMinimal ? 156 : 138;
  const accentY = isMinimal ? 196 : 173;
  const ribbonTopY = isMinimal ? 290 : 326;
  const detailsBaseY = isMinimal ? 350 : 379;
  const closingY = isMinimal ? 434 : 454;
  const noteY = isMinimal ? 462 : 479;

  return (
    <g>
      {/* Card Canvas Background */}
      <rect
        x={0}
        y={0}
        width={cardWidth}
        height={cardHeight}
        fill={palette.cardBg}
      />

      {/* Minimalist Frame Border for Ink Saver */}
      {palette.cardBorder ? (
        <rect
          x={6}
          y={6}
          width={cardWidth - 12}
          height={cardHeight - 12}
          fill="none"
          stroke={palette.cardBorder}
          strokeWidth={1.1}
        />
      ) : null}

      {palette.innerBorder ? (
        <rect
          x={10}
          y={10}
          width={cardWidth - 20}
          height={cardHeight - 20}
          fill="none"
          stroke={palette.innerBorder}
          strokeWidth={0.55}
        />
      ) : null}

      {/* Centered Canonical 360x504 Artwork */}
      <g transform={`translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})`}>
        {/* Ambient Snowflakes & Falling Snow Dots */}
        {showAmbientSnow ? (
          <g>
            {SNOWFLAKE_POSITIONS.map((sf, idx) => (
              <VectorSnowflake
                key={idx}
                x={sf.x}
                y={sf.y}
                r={sf.r}
                color={palette.snowStroke}
                strokeWidth={sf.r > 10 ? 1.35 : 0.95}
                rotateDeg={sf.rot}
              />
            ))}
            {SNOW_DOT_POSITIONS.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill={palette.snowDotFill}
              />
            ))}
          </g>
        ) : null}

        {/* Arched Introductory Line */}
        <ArchedIntroText
          text={introText}
          cx={180}
          apexY={isMinimal ? 82 : 62}
          radius={178}
          fontSize={introSize}
          fill={palette.introText}
        />

        {/* Hero Headline Stack */}
        <text
          x={180}
          y={headlineY}
          fill={palette.headlineText}
          fontFamily={SERIF_FONT}
          fontSize={headlineSize}
          fontWeight={700}
          letterSpacing={headline.length <= 8 ? 2.4 : 1.1}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {headline}
        </text>

        {accentTitle ? (
          <text
            x={180}
            y={accentY}
            fill={palette.accentText}
            fontFamily={SERIF_FONT}
            fontSize={accentSize}
            fontWeight={400}
            fontStyle="italic"
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {accentTitle}
          </text>
        ) : null}

        {/* Central Illustration Zone */}
        {illustration === 'penguins' ? (
          <PenguinsTrio palette={palette} />
        ) : illustration === 'snowflakes' ? (
          <SnowflakeCenterpiece palette={palette} />
        ) : (
          <MinimalOrnament palette={palette} />
        )}

        {/* Swallowtail Date Ribbon Banner */}
        <g>
          <polygon
            points={`46,${ribbonTopY} 314,${ribbonTopY} 301,${ribbonTopY + 16} 314,${ribbonTopY + 32} 46,${ribbonTopY + 32} 59,${ribbonTopY + 16}`}
            fill={palette.ribbonBg}
            stroke={palette.ribbonStroke ?? 'none'}
            strokeWidth={palette.ribbonStroke ? 1.3 : 0}
            strokeLinejoin="miter"
          />
          <text
            x={180}
            y={ribbonTopY + 21.5}
            fill={palette.ribbonText}
            fontFamily={SERIF_FONT}
            fontSize={dateSize}
            fontWeight={700}
            letterSpacing={1.1}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {eventDate}
          </text>
        </g>

        {/* Event Details: Time, Address & RSVP */}
        {eventTime ? (
          <text
            x={180}
            y={detailsBaseY}
            fill={palette.detailPrimary}
            fontFamily={SANS_FONT}
            fontSize={timeSize}
            fontWeight={600}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {eventTime}
          </text>
        ) : null}

        {eventLocation ? (
          <text
            x={180}
            y={detailsBaseY + 20}
            fill={palette.detailSecondary}
            fontFamily={SANS_FONT}
            fontSize={locationSize}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {eventLocation}
          </text>
        ) : null}

        {rsvpInfo ? (
          <text
            x={180}
            y={detailsBaseY + 39}
            fill={palette.detailSecondary}
            fontFamily={SANS_FONT}
            fontSize={rsvpSize}
            fontWeight={400}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {rsvpInfo}
          </text>
        ) : null}

        {/* Closing Celebratory Message */}
        {closingMessage ? (
          <text
            x={180}
            y={closingY}
            fill={palette.closingText}
            fontFamily={SERIF_FONT}
            fontSize={closingSize}
            fontWeight={400}
            fontStyle="italic"
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {closingMessage}
          </text>
        ) : null}

        {/* Optional Footer Note */}
        {footerNote ? (
          <text
            x={180}
            y={noteY}
            fill={palette.noteText}
            fontFamily={SERIF_FONT}
            fontSize={noteSize}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {footerNote}
          </text>
        ) : null}
      </g>
    </g>
  );
}

export function InvitationCanvas({
  content,
  layout,
  illustration,
  showCutLines,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: InvitationCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  // Reserve a clean 14 pt bottom quiet band inside the 36 pt safe margin for the
  // conditional Free-tier watermark so card sizing never jumps when toggling tiers.
  const usableH = innerH - 14;
  const watermarkY = innerY + innerH - 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const ariaHeadline = clampText(
    `${content.headline || 'Winter'} ${content.accentTitle || 'Party'} Invitation`,
    60
  );

  // Compute exact slot coordinates per layout inside the safe printable zone
  const renderSheetCards = () => {
    if (layout === '1-up') {
      return (
        <g transform={`translate(${innerX}, ${innerY})`}>
          <InvitationCardArt
            content={content}
            illustration={illustration}
            palette={palette}
            cardWidth={innerW}
            cardHeight={usableH}
          />
        </g>
      );
    }

    if (layout === '2-up') {
      // Two 5:7 portrait cards rotated -90° and stacked vertically (exact 5×7" fit on A4, 98% on Letter)
      const scale = Math.min(innerW / CARD_H, usableH / (CARD_W * 2));
      const slotW = CARD_H * scale;
      const slotH = CARD_W * scale;
      const startX = innerX + (innerW - slotW) / 2;
      const startY = innerY + (usableH - slotH * 2) / 2;

      return (
        <g>
          {[0, 1].map((row) => {
            const slotY = startY + row * slotH;
            return (
              <g
                key={row}
                transform={`translate(${startX.toFixed(2)}, ${(slotY + slotH).toFixed(2)}) rotate(-90) scale(${scale.toFixed(4)})`}
              >
                <InvitationCardArt
                  content={content}
                  illustration={illustration}
                  palette={palette}
                />
              </g>
            );
          })}

          {showCutLines ? (
            <g>
              <rect
                x={startX}
                y={startY}
                width={slotW}
                height={slotH * 2}
                fill="none"
                stroke={palette.cutLineStroke}
                strokeWidth={0.75}
                strokeDasharray="4 4"
              />
              <line
                x1={startX - 8}
                y1={startY + slotH}
                x2={startX + slotW + 8}
                y2={startY + slotH}
                stroke={palette.cutLineStroke}
                strokeWidth={0.75}
                strokeDasharray="4 4"
              />
            </g>
          ) : null}
        </g>
      );
    }

    // 4-Up: 2×2 portrait invitation cards with clean trim lines
    const scale = Math.min(innerW / (CARD_W * 2), usableH / (CARD_H * 2));
    const slotW = CARD_W * scale;
    const slotH = CARD_H * scale;
    const gridW = slotW * 2;
    const gridH = slotH * 2;
    const startX = innerX + (innerW - gridW) / 2;
    const startY = innerY + (usableH - gridH) / 2;

    const slots = [
      { col: 0, row: 0 },
      { col: 1, row: 0 },
      { col: 0, row: 1 },
      { col: 1, row: 1 },
    ];

    return (
      <g>
        {slots.map(({ col, row }) => (
          <g
            key={`${col}-${row}`}
            transform={`translate(${(startX + col * slotW).toFixed(2)}, ${(startY + row * slotH).toFixed(2)}) scale(${scale.toFixed(4)})`}
          >
            <InvitationCardArt
              content={content}
              illustration={illustration}
              palette={palette}
            />
          </g>
        ))}

        {showCutLines ? (
          <g>
            <rect
              x={startX}
              y={startY}
              width={gridW}
              height={gridH}
              fill="none"
              stroke={palette.cutLineStroke}
              strokeWidth={0.75}
              strokeDasharray="4 4"
            />
            <line
              x1={startX + slotW}
              y1={startY - 8}
              x2={startX + slotW}
              y2={startY + gridH + 8}
              stroke={palette.cutLineStroke}
              strokeWidth={0.75}
              strokeDasharray="4 4"
            />
            <line
              x1={startX - 8}
              y1={startY + slotH}
              x2={startX + gridW + 8}
              y2={startY + slotH}
              stroke={palette.cutLineStroke}
              strokeWidth={0.75}
              strokeDasharray="4 4"
            />
          </g>
        ) : null}
      </g>
    );
  };

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={ariaHeadline}
      >
        {/* Full-bleed flat white sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.sheetBg} />

        {/* Printable Invitation Sheet Layout */}
        {renderSheetCards()}

        {/* Conditional Free-Tier Centered Footer Watermark (Free theme only; never on Pro) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={watermarkY}
            fill="#94A3B8"
            fontFamily={SANS_FONT}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
