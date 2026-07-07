"use client";

import { Play, Maximize, Minimize } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  title: string;
}

export default function CourseVideoPlayer({ title }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<"normal" | "sticky" | "wide">("normal");

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  // 📱 Sticky on scroll (mobile)
  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      if (rect.top <= 0 && window.innerWidth < 768) {
        setMode("sticky");
      } else {
        setMode("normal");
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ⛶ Fullscreen
  const handleFullscreen = async () => {
    if (!containerRef.current) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await containerRef.current.requestFullscreen();
    }
  };

  return (
    <>
      {/* PLAYER */}
      <div
        ref={containerRef}
        className={`
          relative bg-black overflow-hidden transition-all
          ${mode === "sticky" ? "fixed top-0 left-0 z-50 w-full aspect-video" : ""}
          ${mode === "wide" ? "w-full aspect-video" : "aspect-video rounded-xl"}
        `}
      >
        {/* Video */}
        <video
          ref={videoRef}
          src="/video.mp4"
          className="h-full w-full object-cover"
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
        />

        {/* ▶️ Center Play Button */}
        <button
          type="button"
          aria-label={`Toggle video playback for ${title}`}
          onClick={togglePlay}
          className="group absolute inset-0 flex items-center justify-center"
        >
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full bg-accent shadow-lg transition-all duration-200
              ${
                playing
                  ? "scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                  : "opacity-100"
              }
            `}
          >
            <Play
              aria-hidden="true"
              className="ml-0.5 h-6 w-6 fill-text-on-primary text-text-on-primary"
            />
          </span>
        </button>

        {/* Bottom Controls */}
        <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between">
          <button
            onClick={handleFullscreen}
            className="pointer-events-auto text-white"
          >
            <Maximize size={20} />
          </button>

          <button
            onClick={() => setMode(mode === "wide" ? "normal" : "wide")}
            className="pointer-events-auto hidden text-white md:block"
          >
            {mode === "wide" ? <Minimize size={20} /> : "Wide"}
          </button>
        </div>
      </div>
    </>
  );
}