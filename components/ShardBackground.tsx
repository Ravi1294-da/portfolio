"use client";
import React, { useRef, useEffect } from 'react';

export const ShardBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();
    const colors = ['180, 0, 255', '220, 50, 255', '100, 200, 255', '255, 255, 255'];
    const createShard = () => {
      const size = Math.random() * 80 + 20;
      return {
        x: Math.random() * (canvas?.width || 800),
        y: Math.random() * (canvas?.height || 600),
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        points: Array.from({ length: Math.floor(Math.random() * 3) + 3 }).map(() => ({ x: (Math.random() - 0.5) * size, y: (Math.random() - 0.5) * size })),
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.1,
        alphaSpeed: (Math.random() - 0.5) * 0.005,
      };
    };
    const shards = Array.from({ length: 25 }).map(createShard);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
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
        ctx.save();
        ctx.translate(shard.x, shard.y);
        ctx.shadowColor = `rgba(${shard.color}, 0.9)`;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.moveTo(shard.points[0].x, shard.points[0].y);
        for (let i = 1; i < shard.points.length; i++) ctx.lineTo(shard.points[i].x, shard.points[i].y);
        ctx.closePath();
        ctx.fillStyle = `rgba(${shard.color}, ${shard.alpha * 0.15})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${shard.color}, ${shard.alpha * 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animationFrameId); };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
```

---

Save all 7 files with **Ctrl+S** then push:
```
cd C:\Users\rteja12\Downloads\portfolio
git add .
git commit -m "mobile performance fix"
git push