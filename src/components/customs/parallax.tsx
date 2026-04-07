"use client";

import {
  useRef,
  useEffect,
  useState,
  CSSProperties,
  ReactNode,
  ElementType,
} from "react";

interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
  style?: CSSProperties;
  as?: ElementType; // ← ElementType instead of keyof JSX.IntrinsicElements
  clamp?: boolean;
}

export function Parallax({
  children,
  speed = 0.4,
  className = "",
  style,
  as: Tag = "div",
  clamp = true,
}: ParallaxProps) {
  // Always attach the ref to a real div; avoids the union-type explosion
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId: number;

    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const windowH = window.innerHeight;
        const center = rect.top + rect.height / 2 - windowH / 2;
        let shift = center * speed * -1;
        if (clamp) {
          const maxShift = rect.height * 0.5;
          shift = Math.max(-maxShift, Math.min(maxShift, shift));
        }
        setOffset(shift);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [speed, clamp]);

  // When Tag is the default div, render directly with the ref
  if (Tag === "div") {
    return (
      <div
        ref={ref}
        className={className}
        style={{
          ...style,
          transform: `translateY(${offset}px)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    );
  }

  // For other tags: a transparent div holds the ref + transform, Tag is visual only
  return (
    <div
      ref={ref}
      style={{
        transform: `translateY(${offset}px)`,
        willChange: "transform",
        display: "contents", // no layout contribution
      }}
    >
      <Tag className={className} style={style}>
        {children}
      </Tag>
    </div>
  );
}

// ── ParallaxSection ────────────────────────────────────────────────────────────

interface ParallaxSectionProps {
  children: ReactNode;
  background?: ReactNode;
  bgSpeed?: number;
  className?: string;
  style?: CSSProperties;
  minHeight?: string;
  id?: string;
}

export function ParallaxSection({
  children,
  background,
  bgSpeed = 0.25,
  className = "",
  style,
  minHeight = "100vh",
  id,
}: ParallaxSectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${className}`}
      style={{ minHeight, ...style }}
    >
      {background && (
        <Parallax
          speed={bgSpeed}
          className="absolute inset-0 -z-10 pointer-events-none select-none"
          style={{ height: "120%", top: "-10%" }}
        >
          {background}
        </Parallax>
      )}
      <div className="relative z-10 h-full">{children}</div>
    </section>
  );
}
