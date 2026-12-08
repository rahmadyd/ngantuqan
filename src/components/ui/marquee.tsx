"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  speed?: number;
  paused?: boolean;
  direction?: "left" | "right";
  gap?: number;
};

export function Marquee({
  items,
  className,
  speed = 30,
  paused = false,
  direction = "left",
  gap = 48,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const isPaused =
    paused || hoverPaused || userPaused || prefersReducedMotion;
  const duplicatedItems = [...items, ...items];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const container = track?.parentElement;
    if (!track || !container) return;

    const measure = () => {
      setTrackWidth(track.scrollWidth / 2);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || isPaused || trackWidth === 0) return;

    let startTime = 0;
    let frameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      const distance = (elapsed * speed) % trackWidth;

      let position: number;
      if (direction === "left") {
        position = -distance;
      } else {
        position = -(trackWidth - distance);
      }

      track.style.transform = `translateX(${position}px)`;
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [trackWidth, speed, direction, isPaused]);

  return (
    <div
      className={cn("relative max-w-full overflow-clip contain-paint", className)}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocusCapture={() => setHoverPaused(true)}
      onBlurCapture={() => setHoverPaused(false)}
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap will-change-transform"
        style={{ gap: `${gap}px` }}
        aria-hidden="true"
      >
        {duplicatedItems.map((item, i) => (
          <span key={i} className="flex-shrink-0 px-2">
            {item}
          </span>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/50 to-background"
        aria-hidden="true"
      >
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-r from-transparent to-background" />
      </div>
      <button
        type="button"
        className="absolute right-1 bottom-1 z-20 inline-flex size-8 items-center justify-center rounded-md border border-border bg-surface text-text transition-colors hover:bg-text hover:text-bg"
        onClick={() => setUserPaused((current) => !current)}
        aria-pressed={userPaused}
        aria-label={userPaused ? "Resume scrolling" : "Pause scrolling"}
      >
        {userPaused ? (
          <Play aria-hidden="true" className="size-3.5" />
        ) : (
          <Pause aria-hidden="true" className="size-3.5" />
        )}
      </button>
    </div>
  );
}