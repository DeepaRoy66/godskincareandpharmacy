"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface ParallaxProps {
  children: ReactNode;
  /** Pixels of travel across the viewport pass. Negative values reverse direction. */
  speed?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Lightweight rAF scroll parallax. Moves a layer relative to its natural
 * scroll position; disable with prefers-reduced-motion.
 */
export function Parallax({ children, speed = 40, className, style }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;

      // Skip work when the layer is far outside the viewport.
      if (rect.bottom < -240 || rect.top > viewport + 240) return;

      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      node.style.setProperty("--parallax-y", `${(progress * speed).toFixed(2)}px`);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: "translate3d(0, var(--parallax-y, 0px), 0)",
        willChange: "transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
