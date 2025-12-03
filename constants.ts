export const DEFAULT_POINT_COUNT = 50;
export const DEFAULT_SPEED = 1.5;
export const MAX_POINT_COUNT = 300;
export const MIN_POINT_COUNT = 5;
export const MAX_SPEED = 10;
export const MIN_SPEED = 0;

export const PALETTES = {
  Spectrum: [
    "#6366f1", // Indigo
    "#3b82f6", // Blue
    "#06b6d4", // Cyan
    "#10b981", // Emerald
    "#eab308", // Yellow
    "#f97316", // Orange
    "#f43f5e", // Rose
  ],
  Warm: [
    "#fef08a", // Yellow-200
    "#facc15", // Yellow-400
    "#fb923c", // Orange-400
    "#ea580c", // Orange-600
    "#dc2626", // Red-600
    "#991b1b", // Red-800
  ],
  Cool: [
    "#e0f2fe", // Sky-100
    "#7dd3fc", // Sky-300
    "#38bdf8", // Sky-400
    "#60a5fa", // Blue-400
    "#818cf8", // Indigo-400
    "#c084fc", // Purple-400
  ],
  Cyber: [
    "#f0abfc", // Fuchsia-300
    "#d946ef", // Fuchsia-500
    "#8b5cf6", // Violet-500
    "#6366f1", // Indigo-500
    "#0ea5e9", // Sky-500
    "#22d3ee", // Cyan-400
  ],
  Forest: [
    "#bef264", // Lime-300
    "#84cc16", // Lime-500
    "#22c55e", // Green-500
    "#15803d", // Green-700
    "#065f46", // Emerald-800
    "#14532d", // Green-900
  ],
  Monochrome: [
    "#f8fafc", // Slate-50
    "#cbd5e1", // Slate-300
    "#94a3b8", // Slate-400
    "#64748b", // Slate-500
    "#475569", // Slate-600
    "#334155", // Slate-700
  ]
};

export type PaletteKey = keyof typeof PALETTES;
export const DEFAULT_PALETTE: PaletteKey = 'Spectrum';
