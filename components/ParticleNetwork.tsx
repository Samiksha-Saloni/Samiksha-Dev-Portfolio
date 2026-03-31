'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
}

const COUNT = 90;
const MAX_DIST = 220;
const FOV = 600;
const DEPTH = 600;

function project(x: number, y: number, z: number, w: number, h: number) {
  const scale = FOV / (FOV + z + DEPTH * 0.5);
  return {
    sx: x * scale + w / 2,
    sy: y * scale + h / 2,
    scale,
  };
}

export function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let raf: number;
    let rotX = 0;
    let rotY = 0;

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: (Math.random() - 0.5) * 900,
      y: (Math.random() - 0.5) * 900,
      z: (Math.random() - 0.5) * DEPTH,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      vz: (Math.random() - 0.5) * 0.18,
    }));

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas!.width = W;
      canvas!.height = H;
    }

    function rotatePoint(p: Particle) {
      // Rotate around Y axis
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      // Rotate around X axis
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y1 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      return { rx: x1, ry: y1, rz: z2 };
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H);

      rotY += 0.0015;
      rotX += 0.0006;

      // Update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;
        if (Math.abs(p.x) > 500) p.vx *= -1;
        if (Math.abs(p.y) > 500) p.vy *= -1;
        if (Math.abs(p.z) > DEPTH * 0.6) p.vz *= -1;
      }

      // Project all particles
      const projected = particles.map((p) => {
        const { rx, ry, rz } = rotatePoint(p);
        return { ...project(rx, ry, rz, W, H), rz };
      });

      // Draw connections
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist2d = Math.sqrt(dx * dx + dy * dy);
          if (dist2d < MAX_DIST) {
            const opacity = (1 - dist2d / MAX_DIST) * 0.35;
            // Color shifts from purple to cyan based on depth
            const depthT = (a.rz + b.rz) / 2 / DEPTH + 0.5;
            const r = Math.round(145 + depthT * 40);   // 145→185
            const g = Math.round(94  - depthT * 20);   // 94→74
            const bl = Math.round(255 - depthT * 80);  // 255→175
            ctx!.beginPath();
            ctx!.moveTo(a.sx, a.sy);
            ctx!.lineTo(b.sx, b.sy);
            ctx!.strokeStyle = `rgba(${r},${g},${bl},${opacity})`;
            ctx!.lineWidth = 0.8;
            ctx!.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of projected) {
        const size = p.scale * 2.5;
        const depthT = (p.rz + DEPTH * 0.5) / DEPTH;
        const alpha = 0.5 + depthT * 0.5;

        ctx!.beginPath();
        ctx!.arc(p.sx, p.sy, size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(196,190,255,${alpha * 0.9})`;
        ctx!.fill();

        // Glow ring on brighter nodes
        if (p.scale > 0.92) {
          ctx!.beginPath();
          ctx!.arc(p.sx, p.sy, size * 2.4, 0, Math.PI * 2);
          ctx!.strokeStyle = `rgba(145,94,255,${alpha * 0.18})`;
          ctx!.lineWidth = 1;
          ctx!.stroke();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden
    />
  );
}
