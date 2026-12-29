"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

// Only front-facing frames starting from 080
const FRAMES = [
  "frame_080","frame_081","frame_082","frame_083","frame_084","frame_085",
  "frame_086","frame_087","frame_088","frame_089","frame_090","frame_091",
  "frame_092","frame_093","frame_094","frame_095","frame_096","frame_097",
  "frame_098","frame_099","frame_100","frame_101","frame_102","frame_103",
  "frame_104","frame_105","frame_106","frame_107","frame_108","frame_109",
  "frame_110","frame_111","frame_112","frame_113","frame_114","frame_115",
  "frame_116","frame_117","frame_118","frame_119",
];

const FRAME_COUNT = FRAMES.length;
const PRIORITY_FRAMES = 8;

export const ScrollyCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [isFirstLoaded, setIsFirstLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const getFramePath = (name: string) =>
    `/sequence2/${name}_delay-0.066s.webp`;

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const cx = (canvas.width - img.width * ratio) / 2;
    const cy = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height, cx, cy, img.width * ratio, img.height * ratio);
  };

  useEffect(() => {
    if (isMobile !== false) return;
    const imgs: HTMLImageElement[] = new Array(FRAME_COUNT);
    imagesRef.current = imgs;
    let cancelled = false;
    let priorityLoaded = 0;

    for (let i = 0; i < PRIORITY_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(FRAMES[i]);
      imgs[i] = img;
      img.onload = () => {
        if (cancelled) return;
        priorityLoaded++;
        if (i === 0) {
          setTimeout(() => renderFrame(0), 16);
          setIsFirstLoaded(true);
        }
        if (priorityLoaded === PRIORITY_FRAMES) loadRemainingFrames();
      };
    }

    const loadRemainingFrames = () => {
      let idx = PRIORITY_FRAMES;
      const loadNext = () => {
        if (cancelled || idx >= FRAME_COUNT) return;
        const img = new Image();
        img.src = getFramePath(FRAMES[idx]);
        imgs[idx] = img;
        img.onload = () => { idx++; setTimeout(loadNext, 15); };
        img.onerror = () => { idx++; setTimeout(loadNext, 15); };
      };
      loadNext();
      setTimeout(loadNext, 6);
      setTimeout(loadNext, 12);
    };

    return () => { cancelled = true; };
  }, [isMobile]);

  useEffect(() => {
    if (isMobile !== true) return;
    const video = videoRef.current;
    if (!video) return;
    video.load();
    video.addEventListener("canplay", () => {
      setIsFirstLoaded(true);
      video.pause();
    }, { once: true });
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (isMobile !== false) return;
    const index = Math.min(Math.floor(latest), FRAME_COUNT - 1);
    const img = imagesRef.current[index];
    if (img?.complete && img.naturalWidth > 0) {
      renderFrame(index);
    } else {
      for (let offset = 1; offset < 10; offset++) {
        const fallback = imagesRef.current[Math.max(0, index - offset)];
        if (fallback?.complete && fallback.naturalWidth > 0) {
          renderFrame(Math.max(0, index - offset));
          break;
        }
      }
    }
  });

  useEffect(() => {
    if (isMobile !== true) return;
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const video = videoRef.current;
      if (!video || !video.duration) return;
      video.currentTime = v * video.duration;
    });
    return () => unsubscribe();
  }, [isMobile, scrollYProgress]);

  useEffect(() => {
    if (isMobile !== false) return;
    const handleResize = () => {
      const index = Math.min(Math.floor(frameIndex.get()), FRAME_COUNT - 1);
      renderFrame(index);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [frameIndex, isMobile]);

  if (isMobile === null) {
    return (
      <div ref={containerRef} className="absolute inset-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#121212]">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {isMobile === false && (
          <canvas ref={canvasRef} className="w-full h-full block" />
        )}

        {isMobile === true && (
          <video
            ref={videoRef}
            src="/animation.mp4"
            className="w-full h-full object-cover"
            playsInline
            muted
            preload="auto"
          />
        )}

        {!isFirstLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212]">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <p className="text-zinc-400 font-mono text-xs tracking-widest">LOADING</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};