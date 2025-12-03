import React, { useState, useCallback } from 'react';
import { VoronoiCanvas } from './components/VoronoiCanvas';
import { ControlPanel } from './components/ControlPanel';
import { DEFAULT_POINT_COUNT, DEFAULT_SPEED, DEFAULT_PALETTE, PALETTES, PaletteKey } from './constants';

const App: React.FC = () => {
  const [pointCount, setPointCount] = useState<number>(DEFAULT_POINT_COUNT);
  const [speed, setSpeed] = useState<number>(DEFAULT_SPEED);
  const [showPoints, setShowPoints] = useState<boolean>(true);
  const [paletteName, setPaletteName] = useState<PaletteKey>(DEFAULT_PALETTE);
  const [regenerateTrigger, setRegenerateTrigger] = useState<number>(0);

  const handleReset = useCallback(() => {
    setRegenerateTrigger(prev => prev + 1);
  }, []);

  return (
    <div className="w-screen h-screen relative bg-slate-900 overflow-hidden font-sans">
      
      {/* Visualizer Layer */}
      <VoronoiCanvas 
        pointCount={pointCount} 
        speed={speed} 
        showPoints={showPoints}
        regenerateTrigger={regenerateTrigger}
        palette={PALETTES[paletteName]}
      />

      {/* UI Layer */}
      <ControlPanel 
        pointCount={pointCount}
        setPointCount={setPointCount}
        speed={speed}
        setSpeed={setSpeed}
        onReset={handleReset}
        showPoints={showPoints}
        setShowPoints={setShowPoints}
        selectedPalette={paletteName}
        setPalette={setPaletteName}
      />
    </div>
  );
};

export default App;
