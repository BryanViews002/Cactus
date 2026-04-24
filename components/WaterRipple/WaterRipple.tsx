'use client';

import { useEffect, useRef } from 'react';

interface WaveLayer {
  color: string;
  amplitude: number;
  frequency: number;
  phase: number;
  speed: number;
  yOffset: number;
}

interface Props {
  height?: number;
}

export default function WaterRipple({ height = 140 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.offsetWidth;
    canvas.width = width;
    canvas.height = height;

    const layers: WaveLayer[] = [
      { color: 'rgba(26, 58, 58, 0.5)',  amplitude: 10, frequency: 0.012, phase: 0,    speed: 0.018, yOffset: height * 0.55 },
      { color: 'rgba(13, 40, 40, 0.55)', amplitude:  7, frequency: 0.018, phase: 1.2,  speed: 0.022, yOffset: height * 0.65 },
      { color: 'rgba(26, 58, 58, 0.45)', amplitude: 12, frequency: 0.009, phase: 2.4,  speed: 0.014, yOffset: height * 0.72 },
      { color: 'rgba(11, 20, 16, 0.7)',  amplitude:  4, frequency: 0.025, phase: 3.6,  speed: 0.03,  yOffset: height * 0.82 },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const layer of layers) {
        layer.phase += layer.speed;

        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 2) {
          const y = layer.yOffset + Math.sin(x * layer.frequency + layer.phase) * layer.amplitude;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    const onResize = () => {
      width = canvas.offsetWidth;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [height]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: `${height}px`,
        pointerEvents: 'none',
        display: 'block',
      }}
      aria-hidden="true"
    />
  );
}
