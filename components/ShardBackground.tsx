"use client";
import React, { useRef, useEffect } from 'react';

export const ShardBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    interface Shard {
      x: number;
      y: number;
      vx: number;
      vy: number;
      points: { x: number; y: number }[];
      color: string;
      alpha: number;
      alphaSpeed: number;
      size: number;
    }

    const colors = [
      '180, 0, 255',
      '220, 50, 255',
      '100, 200, 255',
      '255, 255, 255',
    ];

    const createShard = (): Shard => {
      const size = Math.random() * 80 + 20;
      const numPoints = Math.floor(Math.random() * 3) + 3;
      const points = Array.from({ length: numPoints }).map(() => ({
        x: (Math.random() - 0.5) * size,
        y: (Math.random() - 0.5) * size,
      }));
      return {
        x: Math.random() * (canvas?.width || 800),
        y: Math.random() * (canvas?.height || 600),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        points,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.1,
        alphaSpeed: (Math.random() - 0.5) * 0.005,
        size,
      };
    };

    const shards: Shard[] = Array.from({ length: 25 }).map(createShard);

    const drawShard = (shard: Shard) => {
      const { x, y, points, color, alpha } = shard;

      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = `rgba(${color}, 0.9)`;
      ctx.shadowBlur = 15;

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.closePath();

      ctx.fillStyle = `rgba(${color}, ${alpha * 0.15})`;
      ctx.fill();

      ctx.strokeStyle = `rgba(${color}, ${alpha * 0.9})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Edge lines connecting random points
      for (let i = 0; i < points.length; i++) {
        const next = points[(i + 2) % points.length];
        ctx.beginPath();
        ctx.moveTo(points[i].x, points[i].y);
        ctx.lineTo(next.x, next.y);
        ctx.strokeStyle = `rgba(${color}, ${alpha * 0.4})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      for (const shard of shards) {
        shard.x += shard.vx;
        shard.y += shard.vy;
        shard.alpha += shard.alphaSpeed;

        if (shard.alpha < 0.05) shard.alphaSpeed = Math.abs(shard.alphaSpeed);
        if (shard.alpha > 0.6) shard.alphaSpeed = -Math.abs(shard.alphaSpeed);

        if (shard.x < -150) shard.x = canvas.width + 150;
        if (shard.x > canvas.width + 150) shard.x = -150;
        if (shard.y < -150) shard.y = canvas.height + 150;
        if (shard.y > canvas.height + 150) shard.y = -150;

        drawShard(shard);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};