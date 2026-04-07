"use client";

import { ReactNode, CSSProperties } from "react";
import Image from "next/image";

// ── Types ──────────────────────────────────────────────────────────────────────

export type EditorialLayout =
  | "full" // single column, centered
  | "split-left" // image left, text right
  | "split-right" // text left, image right
  | "overlay" // text overlaid on image
  | "magazine" // large image top, editorial text below
  | "sidebar" // narrow sidebar left, wide content right
  | "grid-2" // 2-col content grid
  | "grid-3" // 3-col content grid
  | "hero"; // full-bleed hero with text centred

export type EditorialAlign = "left" | "center" | "right";
export type EditorialSize = "sm" | "md" | "lg" | "xl";

export interface EditorialMeta {
  date?: string;
  author?: string;
  category?: string;
  readTime?: string;
  location?: string;
  tags?: string[];
  [key: string]: string | string[] | undefined;
}

export interface EditorialImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  objectFit?: "cover" | "contain" | "fill";
  aspectRatio?: string; // e.g. "16/9", "4/3", "1/1"
}

export interface EditorialProps {
  // Content
  title?: string;
  subtitle?: string;
  description?: string;
  body?: ReactNode | string;
  meta?: EditorialMeta;
  image?: EditorialImage;
  eyebrow?: string; // small label above title
  pullQuote?: string; // large blockquote callout
  cta?: { label: string; href?: string; onClick?: () => void };

  // Layout
  layout?: EditorialLayout;
  align?: EditorialAlign;
  size?: EditorialSize;
  reverse?: boolean; // flip split layouts
  gap?: string; // custom gap override
  imageRatio?: string; // image flex ratio for splits, default "1"
  contentRatio?: string; // content flex ratio for splits, default "1"

  // Visual
  className?: string;
  style?: CSSProperties;
  divider?: boolean; // show horizontal rule between sections
  accentColor?: string; // custom accent override

  // Slots
  headerSlot?: ReactNode; // rendered above title
  footerSlot?: ReactNode; // rendered below body
  overlaySlot?: ReactNode; // for overlay layout extras
}

// ── Helpers ────────────────────────────────────────────────────────────────────

const sizeMap: Record<EditorialSize, { title: string; body: string }> = {
  sm: { title: "text-2xl md:text-3xl", body: "text-sm leading-relaxed" },
  md: { title: "text-3xl md:text-5xl", body: "text-base leading-relaxed" },
  lg: { title: "text-4xl md:text-6xl", body: "text-lg leading-relaxed" },
  xl: { title: "text-5xl md:text-8xl", body: "text-xl leading-relaxed" },
};

const alignMap: Record<EditorialAlign, string> = {
  left: "text-left  items-start",
  center: "text-center items-center",
  right: "text-right  items-end",
};

function MetaBar({ meta }: { meta: EditorialMeta }) {
  const entries = Object.entries(meta).filter(
    ([, v]) => v !== undefined && v !== null && v !== "",
  );
  return (
    <div className="flex flex-wrap gap-4 text-xs tracking-widest uppercase text-muted-foreground/70">
      {entries.map(([key, val]) =>
        Array.isArray(val) ? (
          <span key={key}>{val.join(" · ")}</span>
        ) : (
          <span key={key}>{val as string}</span>
        ),
      )}
    </div>
  );
}

function EditorialImage({ image }: { image: EditorialImage }) {
  const ratio = image.aspectRatio ?? "4/3";
  return (
    <figure
      className="overflow-hidden relative w-full"
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={image.priority}
        className="object-cover w-full h-full"
        style={{ objectFit: image.objectFit ?? "cover" }}
      />
      {image.caption && (
        <figcaption className="absolute bottom-0 left-0 right-0 bg-black/50 text-white/80 text-xs px-3 py-1.5 italic">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

function BodyContent({ body }: { body: ReactNode | string }) {
  if (typeof body === "string") {
    return (
      <div
        className="max-w-none leading-relaxed space-y-4"
        style={{ color: "var(--foreground)", opacity: 0.82 }}
        dangerouslySetInnerHTML={{ __html: body }}
      />
    );
  }
  return <>{body}</>;
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function Editorial({
  title,
  subtitle,
  description,
  body,
  meta,
  image,
  eyebrow,
  pullQuote,
  cta,
  layout = "full",
  align = "left",
  size = "md",
  reverse = false,
  gap = "gap-10 md:gap-16",
  imageRatio = "1",
  contentRatio = "1",
  className = "",
  style,
  divider = false,
  accentColor,
  headerSlot,
  footerSlot,
  overlaySlot,
}: EditorialProps) {
  const { title: titleSize, body: bodySize } = sizeMap[size];
  const alignClass = alignMap[align];

  // ── Shared text block ─────────────────────────────────────────────────────
  const TextBlock = (
    <div className={`flex flex-col ${alignClass} gap-4`}>
      {headerSlot}
      {eyebrow && (
        <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
          {eyebrow}
        </p>
      )}
      {meta && <MetaBar meta={meta} />}
      {divider && <div className="w-12 h-px bg-border" />}
      {title && (
        <h2
          className={`${titleSize} font-black leading-none tracking-tight text-foreground`}
          style={accentColor ? { color: accentColor } : undefined}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="italic text-muted-foreground text-lg md:text-xl">
          {subtitle}
        </p>
      )}
      {description && (
        <p className={`${bodySize} text-muted-foreground max-w-2xl`}>
          {description}
        </p>
      )}
      {pullQuote && (
        <blockquote className="border-l-4 border-primary pl-6 my-2 text-xl italic text-foreground/80 font-semibold leading-snug">
          {pullQuote}
        </blockquote>
      )}
      {body && (
        <div className={`${bodySize} text-foreground/80`}>
          <BodyContent body={body} />
        </div>
      )}
      {cta && (
        <div className="mt-2">
          {cta.href ? (
            <a
              href={cta.href}
              className="inline-block text-xs tracking-widest uppercase border border-foreground/30 px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors duration-200"
            >
              {cta.label}
            </a>
          ) : (
            <button
              onClick={cta.onClick}
              className="inline-block text-xs tracking-widest uppercase border border-foreground/30 px-5 py-2.5 hover:bg-foreground hover:text-background transition-colors duration-200"
            >
              {cta.label}
            </button>
          )}
        </div>
      )}
      {footerSlot}
    </div>
  );

  // ── Layout renderers ──────────────────────────────────────────────────────

  if (layout === "hero") {
    return (
      <div
        className={`relative w-full min-h-[80vh] flex items-center justify-center ${className}`}
        style={style}
      >
        {image && (
          <div className="absolute inset-0 -z-10">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              priority={image.priority}
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
        )}
        <div
          className={`relative z-10 px-8 py-20 flex flex-col ${alignMap[align]} gap-6 text-white max-w-5xl mx-auto w-full`}
        >
          {eyebrow && (
            <p className="text-xs tracking-[0.22em] uppercase opacity-70">
              {eyebrow}
            </p>
          )}
          {meta && <MetaBar meta={meta} />}
          {title && (
            <h2
              className={`${titleSize} font-black leading-none tracking-tight`}
            >
              {title}
            </h2>
          )}
          {subtitle && <p className="italic opacity-80 text-xl">{subtitle}</p>}
          {description && (
            <p className={`${bodySize} opacity-70 max-w-2xl`}>{description}</p>
          )}
          {overlaySlot}
        </div>
      </div>
    );
  }

  if (layout === "overlay") {
    return (
      <div className={`relative overflow-hidden ${className}`} style={style}>
        {image && (
          <div className="absolute inset-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </div>
        )}
        <div
          className={`relative z-10 flex flex-col ${alignClass} gap-4 p-8 md:p-16 text-white min-h-[60vh] justify-end`}
        >
          {eyebrow && (
            <p className="text-xs tracking-[0.22em] uppercase opacity-60">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2
              className={`${titleSize} font-black leading-none tracking-tight`}
            >
              {title}
            </h2>
          )}
          {subtitle && <p className="italic opacity-70 text-xl">{subtitle}</p>}
          {description && (
            <p className={`${bodySize} opacity-60 max-w-2xl`}>{description}</p>
          )}
          {overlaySlot}
        </div>
      </div>
    );
  }

  if (layout === "magazine") {
    return (
      <div className={`flex flex-col ${className}`} style={style}>
        {image && (
          <div
            className="w-full overflow-hidden"
            style={{ aspectRatio: "16/7" }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={1600}
              height={700}
              className="object-cover w-full h-full"
            />
          </div>
        )}
        <div
          className={`px-8 md:px-16 py-10 flex flex-col ${alignClass} ${gap}`}
        >
          {TextBlock}
        </div>
      </div>
    );
  }

  if (layout === "split-left" || layout === "split-right") {
    const isLeft = layout === "split-left";
    const imageFirst = reverse ? !isLeft : isLeft;
    return (
      <div
        className={`flex flex-col md:flex-row ${imageFirst ? "" : "md:flex-row-reverse"} ${gap} ${className}`}
        style={style}
      >
        {image && (
          <div style={{ flex: imageRatio }} className="overflow-hidden">
            <EditorialImage image={image} />
          </div>
        )}
        <div
          style={{ flex: contentRatio }}
          className={`flex flex-col ${alignClass} gap-4 py-4`}
        >
          {TextBlock}
        </div>
      </div>
    );
  }

  if (layout === "sidebar") {
    return (
      <div
        className={`flex flex-col md:flex-row ${gap} ${className}`}
        style={style}
      >
        <div className="md:w-64 shrink-0 flex flex-col gap-4">
          {eyebrow && (
            <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
              {eyebrow}
            </p>
          )}
          {meta && <MetaBar meta={meta} />}
          {title && (
            <h2 className={`${sizeMap.sm.title} font-black leading-tight`}>
              {title}
            </h2>
          )}
          {image && <EditorialImage image={image} />}
          {headerSlot}
        </div>
        <div className="flex-1 flex flex-col gap-4">
          {subtitle && (
            <p className="italic text-muted-foreground text-xl">{subtitle}</p>
          )}
          {description && (
            <p className={`${bodySize} text-muted-foreground`}>{description}</p>
          )}
          {body && (
            <div className={bodySize}>
              <BodyContent body={body} />
            </div>
          )}
          {footerSlot}
        </div>
      </div>
    );
  }

  if (layout === "grid-2" || layout === "grid-3") {
    const cols =
      layout === "grid-2"
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 md:grid-cols-3";
    return (
      <div className={`grid ${cols} ${gap} ${className}`} style={style}>
        {image && <EditorialImage image={image} />}
        <div className={`flex flex-col ${alignClass} gap-4`}>
          {eyebrow && (
            <p className="text-xs tracking-[0.22em] uppercase text-muted-foreground">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className={`${titleSize} font-black leading-tight`}>{title}</h2>
          )}
          {description && <p className={bodySize}>{description}</p>}
          {body && (
            <div className={bodySize}>
              <BodyContent body={body} />
            </div>
          )}
        </div>
      </div>
    );
  }

  // default: "full"
  return (
    <div
      className={`flex flex-col ${alignClass} ${gap} ${className}`}
      style={style}
    >
      {image && <EditorialImage image={image} />}
      {TextBlock}
    </div>
  );
}
