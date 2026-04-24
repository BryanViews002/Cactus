'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  color: string;
  opacity: number;
  cycle: number;
  cycleSpeed: number;
}

const COLORS = ['#C8A96E', '#DFC28E', '#4A7050', '#F5ECD8'];
const COUNT = 120;

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: randomBetween(0, width),
      y: randomBetween(0, height),
      radius: randomBetween(0.6, 2.2),
      speedY: randomBetween(0.15, 0.5),
      speedX: randomBetween(-0.15, 0.15),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: randomBetween(0.05, 0.6),
      cycle: Math.random() * Math.PI * 2,
      cycleSpeed: randomBetween(0.005, 0.02),
    }));

    let frame = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      for (const p of particles) {
        p.y -= p.speedY;
        p.x += Math.sin(frame * p.cycleSpeed) * 0.4;
        p.cycle += p.cycleSpeed;

        const opacity = 0.05 + Math.abs(Math.sin(p.cycle)) * 0.55;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.y < -5) {
          p.y = height + 5;
          p.x = randomBetween(0, width);
        }
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    const onResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      aria-hidden="true"
    />
  );
}
