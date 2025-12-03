import React, { useEffect, useRef, useCallback, useMemo } from 'react';
import * as d3 from 'd3';
import { Particle, Dimensions } from '../types';

interface VoronoiCanvasProps {
  pointCount: number;
  speed: number;
  showPoints: boolean;
  regenerateTrigger: number;
  palette: string[];
}

export const VoronoiCanvas: React.FC<VoronoiCanvasProps> = ({ 
  pointCount, 
  speed, 
  showPoints,
  regenerateTrigger,
  palette
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const requestRef = useRef<number>();
  const dimensionsRef = useRef<Dimensions>({ width: 0, height: 0 });

  // Update color interpolator when palette changes
  const colorInterpolator = useMemo(() => d3.interpolateRgbBasis(palette), [palette]);

  // Initialize particles with random positions and velocities
  const initParticles = useCallback((width: number, height: number, count: number) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2, // Random velocity -1 to 1
        vy: (Math.random() - 0.5) * 2,
      });
    }
    particlesRef.current = newParticles;
  }, []);

  // Handle Resize
  const handleResize = useCallback(() => {
    if (containerRef.current && canvasRef.current) {
      const { clientWidth, clientHeight } = containerRef.current;
      const dpr = window.devicePixelRatio || 1;
      
      // Set actual size in memory (scaled to account for extra pixel density)
      canvasRef.current.width = clientWidth * dpr;
      canvasRef.current.height = clientHeight * dpr;
      
      // Normalize coordinate system to use css pixels
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);

      canvasRef.current.style.width = `${clientWidth}px`;
      canvasRef.current.style.height = `${clientHeight}px`;

      dimensionsRef.current = { width: clientWidth, height: clientHeight };
      
      // Re-init if particles are empty or if we want to reset on massive resize
      if (particlesRef.current.length === 0) {
        initParticles(clientWidth, clientHeight, pointCount);
      }
    }
  }, [initParticles, pointCount]);

  // Main Animation Loop
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = dimensionsRef.current;
    const particles = particlesRef.current;

    // 1. Update Positions
    for (const p of particles) {
      p.x += p.vx * speed;
      p.y += p.vy * speed;

      // Wrap around logic (Pac-Man style)
      if (p.x < 0) {
        p.x += width;
      } else if (p.x > width) {
        p.x -= width;
      }

      if (p.y < 0) {
        p.y += height;
      } else if (p.y > height) {
        p.y -= height;
      }
    }

    // 2. Clear Canvas
    ctx.clearRect(0, 0, width, height);

    // 3. Compute Voronoi
    // D3 Delaunay expects [x, y] arrays
    const points = particles.map(p => [p.x, p.y] as [number, number]);
    const delaunay = d3.Delaunay.from(points);
    const voronoi = delaunay.voronoi([0, 0, width, height]);

    // 4. Render Cells
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; // Subtle white border

    // Calculate metrics for dynamic coloring
    const avgArea = (width * height) / (particles.length || 1);
    // Max expected area for normalization (cells rarely get larger than 2.5x average in a uniform distribution)
    const maxAreaReference = avgArea * 2.5; 
    const avgRadius = Math.sqrt(avgArea); 

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const polygon = voronoi.cellPolygon(i);

      if (!polygon) continue;

      // Calculate Area
      const area = Math.abs(d3.polygonArea(polygon));
      
      // Map normalized area to color scale [0, 1]
      // Clamp to ensure we don't go out of bounds
      const t = Math.min(Math.max(area / maxAreaReference, 0), 1);
      const dynamicColor = colorInterpolator(t);
      
      ctx.beginPath();
      voronoi.renderCell(i, ctx);
      
      // Radial gradient from centroid
      // Extending radius slightly beyond "average" to fill space better but keep corners dark
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, avgRadius * 2);
      
      gradient.addColorStop(0, dynamicColor);      // Dynamic color based on size
      gradient.addColorStop(1, '#0f172a');        // Fade to background color (Slate-900)

      ctx.fillStyle = gradient;
      
      // Fill with gradient
      ctx.fill();
      ctx.stroke();
    }

    // 5. Render Points (Optional)
    if (showPoints) {
      ctx.fillStyle = '#ffffff';
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, 2 * Math.PI);
        ctx.fill();
      }
    }

    requestRef.current = requestAnimationFrame(animate);
  }, [speed, showPoints, colorInterpolator]);

  // Setup Resize Observer
  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  // Initialization & Regeneration Trigger
  useEffect(() => {
    const { width, height } = dimensionsRef.current;
    if (width > 0 && height > 0) {
      initParticles(width, height, pointCount);
    }
  }, [pointCount, regenerateTrigger, initParticles]);

  // Start Animation Loop
  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden bg-slate-900">
      <canvas ref={canvasRef} className="block" />
      <div className="absolute bottom-4 left-4 pointer-events-none">
        <h1 className="text-4xl font-bold text-white/10 tracking-tighter select-none">KINETIC VORONOI</h1>
      </div>
    </div>
  );
};
