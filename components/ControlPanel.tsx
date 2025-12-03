import React from 'react';
import { Settings2, RefreshCw, Palette } from 'lucide-react';
import { MAX_POINT_COUNT, MIN_POINT_COUNT, MAX_SPEED, MIN_SPEED, PALETTES, PaletteKey } from '../constants';

interface ControlPanelProps {
  pointCount: number;
  setPointCount: (count: number) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  onReset: () => void;
  showPoints: boolean;
  setShowPoints: (show: boolean) => void;
  selectedPalette: PaletteKey;
  setPalette: (palette: PaletteKey) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  pointCount,
  setPointCount,
  speed,
  setSpeed,
  onReset,
  showPoints,
  setShowPoints,
  selectedPalette,
  setPalette
}) => {
  return (
    <div className="absolute top-4 right-4 z-10 w-80 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl p-5 shadow-2xl text-slate-100 transition-all duration-300 max-h-[90vh] overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-indigo-400" />
          Settings
        </h2>
        <button
          onClick={onReset}
          className="p-2 hover:bg-slate-700/50 rounded-full transition-colors group"
          title="Regenerate Points"
        >
          <RefreshCw className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:rotate-180 transition-all duration-500" />
        </button>
      </div>

      <div className="space-y-6">
        {/* Point Count Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="text-slate-400 font-medium">Particle Count</label>
            <span className="font-mono text-indigo-300">{pointCount}</span>
          </div>
          <input
            type="range"
            min={MIN_POINT_COUNT}
            max={MAX_POINT_COUNT}
            step={1}
            value={pointCount}
            onChange={(e) => setPointCount(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400 transition-all"
          />
        </div>

        {/* Speed Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <label className="text-slate-400 font-medium">Motion Speed</label>
            <span className="font-mono text-emerald-300">{speed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min={MIN_SPEED}
            max={MAX_SPEED}
            step={0.1}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400 transition-all"
          />
        </div>

        {/* Palette Selector */}
        <div className="space-y-3">
           <div className="flex items-center gap-2 text-sm text-slate-400 font-medium">
             <Palette className="w-4 h-4" />
             Color Theme
           </div>
           <div className="grid grid-cols-2 gap-2">
             {(Object.entries(PALETTES) as [PaletteKey, string[]][]).map(([name, colors]) => (
               <button
                 key={name}
                 onClick={() => setPalette(name)}
                 className={`relative h-10 rounded-lg overflow-hidden border transition-all duration-200 group ${
                   selectedPalette === name 
                     ? 'border-white ring-2 ring-indigo-500/50 scale-[1.02]' 
                     : 'border-slate-700 hover:border-slate-500 opacity-70 hover:opacity-100'
                 }`}
               >
                 <div 
                   className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity" 
                   style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[Math.floor(colors.length/2)]}, ${colors[colors.length-1]})` }} 
                 />
                 <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                   {name}
                 </span>
               </button>
             ))}
           </div>
        </div>

        {/* Toggle Points */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
          <label className="text-sm text-slate-400 font-medium cursor-pointer" htmlFor="show-points">
            Show Centroids
          </label>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              id="show-points" 
              type="checkbox" 
              checked={showPoints} 
              onChange={(e) => setShowPoints(e.target.checked)} 
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>
      </div>
      
      <div className="mt-8 text-xs text-slate-500 font-light text-center">
        Powered by React, D3 & Tailwind
      </div>
    </div>
  );
};
