"use client";

import { useEffect, useRef } = from "react";
import { useScroll } from "framer-motion";

export const ScrollyCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.play().then(() => {
      video.pause();
    }).catch(() => {});

    const unsubscribe = scrollYProgress.on("change", (v) => {
      if (!video || !video.duration) return;
      video.currentTime = v * video.duration;
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="h-[500vh] bg-[#121212] relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src="/animation.mp4"
          className="w-full h-full object-cover"
          playsInline
          muted
          preload="auto"
        />
      </div>
    </div>
  );
};