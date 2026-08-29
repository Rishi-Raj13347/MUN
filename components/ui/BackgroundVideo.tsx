"use client";

import { useEffect, useRef, useState } from "react";

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Immediately trigger playback on mount
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // If browser autoplay policy delays playback, retry on first interaction
          const handleFirstInteraction = () => {
            if (videoRef.current) {
              videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
            }
          };
          window.addEventListener("click", handleFirstInteraction, { once: true });
          window.addEventListener("touchstart", handleFirstInteraction, { once: true, passive: true });
          window.addEventListener("scroll", handleFirstInteraction, { once: true, passive: true });
        });
    }
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-[#040814]">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onPlaying={() => setIsPlaying(true)}
        className={`w-full h-full object-cover filter brightness-[0.9] contrast-[1.15] saturate-[1.2] transition-opacity duration-500 ${
          isPlaying ? "opacity-50 sm:opacity-65" : "opacity-0"
        }`}
      >
        <source src="/media/hero-video.mp4" type="video/mp4" />
      </video>
      {/* Subtle Ambient Navy Tint & Vignettes */}
      <div className="absolute inset-0 bg-[#040814]/40 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#040814_95%)] opacity-70 pointer-events-none" />
    </div>
  );
}
