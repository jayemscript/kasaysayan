import Content from "./content";
import { ParallaxSection, Parallax } from "@/components/customs/parallax";

// ── Hero ───────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <ParallaxSection
      id="hero"
      minHeight="100vh"
      className="border-b border-border bg-background"
      background={
        // Large ghost watermark in background
        <div className="w-full h-full flex items-center justify-center pointer-events-none select-none">
          <span className="text-[30vw] font-black tracking-tighter opacity-[0.03] text-foreground uppercase leading-none">
            PH
          </span>
        </div>
      }
      bgSpeed={0.15}
    >
      {/* Horizontal rule top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      {/* Vertical decorative lines */}
      <div className="absolute left-[max(2rem,4vw)] top-0 bottom-0 w-px bg-border/40 hidden md:block pointer-events-none" />
      <div className="absolute right-[max(2rem,4vw)] top-0 bottom-0 w-px bg-border/40 hidden md:block pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-center">
        {/* Slow parallax on eyebrow */}
        <Parallax
          speed={0.08}
          className="flex flex-col items-center gap-6 w-full"
        >
          <p className="text-xs tracking-[0.28em] uppercase text-muted-foreground">
            Philippine History · 1521 – 1946
          </p>

          <div className="w-12 h-px bg-border" />

          {/* Main title — very large */}
          <h1 className="text-[clamp(4rem,14vw,9rem)] font-black leading-none tracking-tight text-foreground">
            Kasaysayan
          </h1>

          <p className="italic text-muted-foreground text-[clamp(1rem,3vw,1.5rem)]">
            Remembering our Past
          </p>

          <div className="w-12 h-px bg-border" />

          <p className="text-xs tracking-[0.18em] uppercase text-muted-foreground/60">
            By Jommel P. Tactaquin · Veterans Memorial and Historical Division
          </p>

          {/* Chapter navigation pills */}
          <nav className="flex flex-wrap justify-center gap-3 mt-8 max-w-2xl">
            {[
              { href: "#pre-colonial", label: "I · Pre-Colonial" },
              { href: "#spanish-contact", label: "II · Spanish Contact" },
              { href: "#battle-mactan", label: "III · Mactan" },
              { href: "#spanish-colonial", label: "IV · Colonial Rule" },
              { href: "#propaganda-rizal", label: "V · Ilustrados" },
              { href: "#revolution", label: "VI · Revolution" },
              { href: "#independence-american", label: "VII · American Era" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-[10px] tracking-widest uppercase px-4 py-2 border border-border/60 text-muted-foreground hover:border-foreground hover:text-foreground transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </Parallax>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30">
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-foreground animate-[grow_1.5s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Horizontal rule bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
    </ParallaxSection>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Hero />
      <Content />
    </>
  );
}
