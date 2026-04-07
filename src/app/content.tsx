"use client";

import { CSSProperties } from "react";
import { ParallaxSection, Parallax } from "@/components/customs/parallax";
import { Editorial } from "@/components/customs/editorial";
import { pages, PageData } from "@/app/data/pages";

// ── Per-theme inline style tokens ─────────────────────────────────────────────
// We can't rely on Tailwind dark: variants here because the dark/light split
// is per-section, not global. Instead we inject CSS custom properties directly
// onto the section so all descendant text utilities pick up the right values.

const lightTokens: CSSProperties = {
  // matches globals.css :root values
  ["--foreground" as string]: "oklch(0.24 0 0)",
  ["--muted-foreground" as string]: "oklch(0.50 0 0)",
  ["--border" as string]: "oklch(0.88 0 0)",
  ["--primary" as string]: "oklch(0.43 0.04 42.00)",
};

const darkTokens: CSSProperties = {
  ["--foreground" as string]: "oklch(0.95 0 0)",
  ["--muted-foreground" as string]: "oklch(0.72 0 0)",
  ["--border" as string]: "oklch(0.35 0.01 88)",
  ["--primary" as string]: "oklch(0.92 0.05 67.14)",
};

// ── Single page section ────────────────────────────────────────────────────────

function PageSection({ page }: { page: PageData }) {
  const {
    id,
    sectionLabel,
    bgColor,
    bgImage,
    minHeight,
    paddingClass,
    theme = "light",
    ...editorialProps
  } = page;

  const isDark = theme === "dark";
  const tokens = isDark ? darkTokens : lightTokens;

  const background = (
    <div className="w-full h-full relative overflow-hidden">
      {sectionLabel && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            className="text-[18vw] font-black tracking-tighter uppercase whitespace-nowrap leading-none"
            style={{ opacity: isDark ? 0.07 : 0.05, color: "currentColor" }}
          >
            {sectionLabel}
          </span>
        </div>
      )}
      {bgImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={bgImage}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover"
          style={{ opacity: isDark ? 0.15 : 0.12 }}
        />
      )}
    </div>
  );

  return (
    <ParallaxSection
      id={id}
      minHeight={minHeight ?? "100vh"}
      style={{
        backgroundColor: bgColor ?? (isDark ? "#111" : "var(--background)"),
        // Inject the right token set so all CSS-var-based utilities resolve correctly
        ...tokens,
      }}
      background={background}
      bgSpeed={0.2}
      className="border-b border-border/20"
    >
      {/* Decorative chapter number */}
      <Parallax
        speed={0.1}
        className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 pointer-events-none select-none hidden md:flex"
      >
        <span
          className="text-[8rem] font-black tracking-tighter leading-none"
          style={{
            opacity: 0.07,
            color: isDark ? "#fff" : "#000",
          }}
        >
          {String(pages.indexOf(page) + 1).padStart(2, "0")}
        </span>
      </Parallax>

      {/* Content */}
      <div
        className={`relative max-w-7xl mx-auto ${paddingClass ?? "px-8 md:px-20 py-32"}`}
      >
        <Editorial {...editorialProps} />
      </div>

      {/* Scroll hint on first section only */}
      {pages.indexOf(page) === 0 && (
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
          style={{ opacity: 0.35, color: isDark ? "#fff" : "#000" }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-current" />
        </div>
      )}
    </ParallaxSection>
  );
}

// ── Main content ───────────────────────────────────────────────────────────────

export default function Content() {
  return (
    <main>
      {pages.map((page) => (
        <PageSection key={page.id} page={page} />
      ))}

      {/* Footer */}
      <footer
        className="border-t border-border py-16 px-8 text-center flex flex-col items-center gap-4"
        style={lightTokens}
      >
        <div className="w-12 h-px bg-border" />
        <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
          Philippine History · 1521 – 1946
        </p>
        <p className="text-xs text-muted-foreground/50">
          By Jommel P. Tactaquin · Veterans Memorial and Historical Division ·
          Philippine Veterans Affairs Office
        </p>
        <div className="w-12 h-px bg-border mt-2" />
      </footer>
    </main>
  );
}
