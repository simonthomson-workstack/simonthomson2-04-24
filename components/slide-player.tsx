"use client";

import type { TouchEvent as ReactTouchEvent } from "react";
import { useState, useEffect, useCallback, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
const logoIcon = "/assets/image_1770743595788.png";

export interface SlideData {
  type: "title" | "content" | "stats" | "image" | "mixed" | "split" | "grid" | "quote" | "dark" | "cta";
  heading?: string;
  subheading?: string;
  overline?: string;
  body?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: Array<{
    label?: string;
    value?: string;
    desc?: string;
    icon?: string;
    color?: string;
    tag?: string;
    tagColor?: string;
  }>;
  columns?: Array<{
    heading: string;
    body?: string;
    items?: string[];
    color?: string;
    badge?: string;
  }>;
  quote?: string;
  attribution?: string;
  bgColor?: "default" | "dark" | "muted" | "brand";
  layout?: "centered" | "left" | "two-column";
}

interface SlidePlayerProps {
  slides: SlideData[];
  deckTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

const BRAND_PURPLE = "#3831FA";
const BRAND_TEAL = "#3EA8AE";

export function SlidePlayer({ slides, deckTitle, isOpen, onClose }: SlidePlayerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = slides.length;

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(Math.max(0, Math.min(index, totalSlides - 1)));
  }, [totalSlides]);

  const handleClose = useCallback(() => {
    if (window.location.hash.startsWith("#slide-")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    onClose();
  }, [onClose]);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          handleClose();
          break;
        case "ArrowRight":
        case " ":
          e.preventDefault();
          goNext();
          break;
        case "ArrowLeft":
          e.preventDefault();
          goPrev();
          break;
        case "Home":
          e.preventDefault();
          goToSlide(0);
          break;
        case "End":
          e.preventDefault();
          goToSlide(totalSlides - 1);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose, goNext, goPrev, goToSlide, totalSlides]);

  useEffect(() => {
    if (isOpen) {
      setCurrentSlide(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      window.location.hash = `slide-${currentSlide + 1}`;
    }
  }, [currentSlide, isOpen]);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  if (!isOpen || totalSlides === 0) return null;

  const slide = slides[currentSlide];
  if (!slide) return null;
  const progress = ((currentSlide + 1) / totalSlides) * 100;
  const isDark = slide.bgColor === "dark" || slide.bgColor === "brand" || slide.type === "dark" || slide.type === "cta";

  const bgStyle = slide.bgColor === "brand"
    ? { background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 40%, #0d2a3a 70%, #0a0e17 100%)" }
    : isDark
      ? { background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 50%, #0a0e17 100%)" }
      : { backgroundColor: "#ffffff" };

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${deckTitle} presentation - slide ${currentSlide + 1} of ${totalSlides}`}
      className="fixed inset-0 z-[100] flex flex-col"
      style={bgStyle}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-testid="slide-player-overlay"
    >
      {(slide.bgColor === "brand" || isDark) && (
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(circle at 25% 20%, rgba(56,49,250,${slide.bgColor === "brand" ? "0.18" : "0.12"}), transparent 50%), radial-gradient(circle at 75% 75%, rgba(62,168,174,${slide.bgColor === "brand" ? "0.12" : "0.08"}), transparent 50%)`
        }} />
      )}

      <div
        className="absolute top-0 left-0 h-[3px] transition-all duration-500 ease-out z-[101]"
        style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }}
        data-testid="slide-progress-bar"
      />

      <div className="flex items-center justify-between px-5 py-2.5 shrink-0 relative z-10" style={{
        backgroundColor: isDark ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.03)",
        backdropFilter: isDark ? "blur(12px)" : "none",
      }}>
        <div className="flex items-center gap-2.5">
          <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
          <span className="text-[11px] font-medium tracking-[0.15em] uppercase" style={{ color: isDark ? "rgba(255,255,255,0.7)" : "#475569" }}>
            Everperform
          </span>
          <span className="text-[11px] mx-1.5" style={{ color: isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)" }}>|</span>
          <span className="text-[11px]" style={{ color: isDark ? "rgba(255,255,255,0.45)" : "#64748b" }}>{deckTitle}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-medium mr-3 tabular-nums" style={{ color: isDark ? "rgba(255,255,255,0.5)" : "#64748b" }} data-testid="slide-counter">
            {currentSlide + 1} / {totalSlides}
          </span>
          <Button variant="ghost" size="sm" onClick={toggleFullscreen} className="h-7 w-7 p-0 rounded-lg" style={{ color: isDark ? "rgba(255,255,255,0.6)" : "#64748b" }} data-testid="button-fullscreen">
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleClose} aria-label="Close presentation" className="h-7 w-7 p-0 rounded-lg" style={{ color: isDark ? "rgba(255,255,255,0.6)" : "#64748b" }} data-testid="button-close-presentation">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative overflow-hidden px-6 z-10">
        <button
          onClick={goPrev}
          disabled={currentSlide === 0}
          className="absolute left-3 md:left-8 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-10 hover:scale-110"
          style={{ backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)", color: isDark ? "rgba(255,255,255,0.8)" : "#475569", backdropFilter: "blur(8px)" }}
          aria-label="Previous slide"
          data-testid="button-prev-slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="w-full max-w-[960px] mx-auto">
          <SlideRenderer slide={slide} />
        </div>

        <button
          onClick={goNext}
          disabled={currentSlide === totalSlides - 1}
          className="absolute right-3 md:right-8 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-10 hover:scale-110"
          style={{ backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)", color: isDark ? "rgba(255,255,255,0.8)" : "#475569", backdropFilter: "blur(8px)" }}
          aria-label="Next slide"
          data-testid="button-next-slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="shrink-0 px-4 py-3 flex items-center justify-center gap-2 overflow-x-auto relative z-10" style={{
        backgroundColor: isDark ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.03)",
        backdropFilter: isDark ? "blur(12px)" : "none",
      }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className="shrink-0 rounded-full transition-all duration-300"
            style={{
              width: i === currentSlide ? 24 : 8,
              height: 8,
              backgroundColor: i === currentSlide
                ? (isDark ? "white" : BRAND_PURPLE)
                : (isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)"),
            }}
            data-testid={`slide-dot-${i}`}
          />
        ))}
      </div>
    </div>
  );
}

function DeviceFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto" style={{ maxWidth: 620 }}>
      <div className="rounded-xl overflow-hidden" style={{
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.05) inset",
        background: "#111827",
      }}>
        <div className="flex items-center gap-1.5 px-3.5 py-2" style={{ background: "linear-gradient(180deg, #1f2937 0%, #1a2332 100%)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex-1 text-center">
            <span className="inline-block text-[9px] text-white/25 font-mono bg-white/[0.04] rounded px-3 py-0.5">app.everperform.com</span>
          </span>
          <span className="w-14" />
        </div>
        <img src={src} alt={alt} className="w-full block" />
      </div>
    </div>
  );
}

function SlideRenderer({ slide }: { slide: SlideData }) {
  const isDark = slide.bgColor === "dark" || slide.bgColor === "brand" || slide.type === "dark" || slide.type === "cta";
  const textColor = isDark ? "#ffffff" : "#0f172a";
  const mutedColor = isDark ? "rgba(255,255,255,0.6)" : "#475569";
  const subtleColor = isDark ? "rgba(255,255,255,0.35)" : "#94a3b8";

  const cardBg = isDark ? "rgba(255,255,255,0.05)" : "#f8fafc";
  const cardBorder = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";

  const pillarColors = [BRAND_PURPLE, BRAND_TEAL, "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

  switch (slide.type) {
    case "title":
      return (
        <div className="text-center px-8 py-10" data-testid="slide-title">
          {slide.overline && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-6" style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
              {slide.overline}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6" style={{ color: textColor, whiteSpace: "pre-line" }}>
            {slide.heading}
          </h1>
          {slide.subheading && (
            <p className="text-base md:text-lg max-w-[600px] mx-auto leading-relaxed mb-10" style={{ color: mutedColor }}>
              {slide.subheading}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="flex items-center justify-center gap-12 mt-6">
              {slide.items.map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-11 h-11 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${item.color}18`, border: `2px solid ${item.color}35` }}>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                  <p className="text-sm font-semibold tracking-tight" style={{ color: textColor }}>{item.label}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: subtleColor }}>{item.desc}</p>
                </div>
              ))}
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-10">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );

    case "content":
      return (
        <div className={`px-8 py-10 ${slide.layout === "centered" ? "text-center" : ""}`} data-testid="slide-content">
          {slide.overline && (
            <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] mb-4 ${slide.layout === "centered" ? "" : ""}`} style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className={`text-base md:text-lg mb-6 ${slide.layout === "centered" ? "mx-auto" : ""} max-w-[680px] leading-relaxed`} style={{ color: mutedColor }}>
              {slide.subheading}
            </p>
          )}
          {slide.body && (
            <p className={`text-sm md:text-base leading-relaxed mb-6 ${slide.layout === "centered" ? "mx-auto" : ""} max-w-[680px]`} style={{ color: mutedColor }}>
              {slide.body}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className={`${slide.layout === "centered" ? "flex items-center justify-center gap-8 mt-8" : "space-y-3 max-w-[680px]"}`}>
              {slide.items.map((item, i) => (
                slide.layout === "centered" ? (
                  <div key={i} className="text-center px-6 py-5 rounded-xl" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                    <div className="w-3.5 h-3.5 rounded-full mx-auto mb-3" style={{ backgroundColor: item.color }} />
                    <p className="text-sm font-semibold" style={{ color: textColor }}>{item.label}</p>
                    <p className="text-[11px] mt-1" style={{ color: mutedColor }}>{item.desc}</p>
                  </div>
                ) : (
                  <div key={i} className="flex items-start gap-3">
                    <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color || BRAND_PURPLE }} />
                    <div>
                      {item.label && <span className="font-semibold" style={{ color: textColor }}>{item.label}</span>}
                      {item.label && item.desc && <span style={{ color: mutedColor }}> — </span>}
                      {item.desc && <span style={{ color: mutedColor }}>{item.desc}</span>}
                      {!item.label && !item.desc && item.value && <span style={{ color: mutedColor }}>{item.value}</span>}
                    </div>
                  </div>
                )
              ))}
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-8">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );

    case "stats":
      return (
        <div className="px-8 py-10" data-testid="slide-stats">
          <div className="text-center mb-10">
            {slide.overline && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
                {slide.overline}
              </p>
            )}
            {slide.heading && (
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: textColor }}>
                {slide.heading}
              </h2>
            )}
            {slide.subheading && (
              <p className="text-base max-w-[680px] mx-auto leading-relaxed" style={{ color: mutedColor }}>{slide.subheading}</p>
            )}
          </div>
          {slide.items && (
            <div className={`grid gap-4 ${slide.items.length <= 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {slide.items.map((item, i) => (
                <div key={i} className="text-center p-6 rounded-xl relative overflow-hidden" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${item.color || pillarColors[i % pillarColors.length]}, ${BRAND_TEAL})` }} />
                  <p className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2" style={{ color: item.color || BRAND_PURPLE }}>
                    {item.value}
                  </p>
                  <p className="text-xs leading-snug font-medium" style={{ color: mutedColor }}>{item.label}</p>
                </div>
              ))}
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-8">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );

    case "image":
      return (
        <div className="px-8 py-10" data-testid="slide-image">
          <div className="text-center mb-8">
            {slide.overline && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
                {slide.overline}
              </p>
            )}
            {slide.heading && (
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: textColor }}>
                {slide.heading}
              </h2>
            )}
            {slide.subheading && (
              <p className="text-base max-w-[680px] mx-auto leading-relaxed" style={{ color: mutedColor }}>{slide.subheading}</p>
            )}
          </div>
          {slide.imageSrc && (
            <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
          )}
        </div>
      );

    case "split":
      return (
        <div className="px-8 py-10" data-testid="slide-split">
          <div className="text-center mb-8">
            {slide.overline && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
                {slide.overline}
              </p>
            )}
            {slide.heading && (
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight" style={{ color: textColor }}>
                {slide.heading}
              </h2>
            )}
          </div>
          {slide.columns && (
            <div className={`grid grid-cols-1 gap-4 ${slide.columns.length === 2 ? "md:grid-cols-2" : slide.columns.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
              {slide.columns.map((col, i) => {
                const accent = pillarColors[i % pillarColors.length];
                return (
                  <div key={i} className="rounded-xl p-5 relative overflow-hidden" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}80)` }} />
                    {col.badge && (
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-1 rounded-full mb-3" style={{
                        backgroundColor: isDark ? `${accent}18` : `${accent}10`,
                        color: isDark ? BRAND_TEAL : accent,
                      }}>
                        {col.badge}
                      </span>
                    )}
                    <h3 className="text-base font-bold tracking-tight mb-2" style={{ color: textColor }}>
                      {col.heading}
                    </h3>
                    {col.body && <p className="text-sm leading-relaxed mb-3" style={{ color: mutedColor }}>{col.body}</p>}
                    {col.items && (
                      <ul className="space-y-2">
                        {col.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: mutedColor }}>
                            <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-8">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );

    case "grid":
      return (
        <div className="px-8 py-10" data-testid="slide-grid">
          <div className="text-center mb-8">
            {slide.overline && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
                {slide.overline}
              </p>
            )}
            {slide.heading && (
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: textColor }}>
                {slide.heading}
              </h2>
            )}
            {slide.subheading && (
              <p className="text-base max-w-[680px] mx-auto leading-relaxed" style={{ color: mutedColor }}>{slide.subheading}</p>
            )}
          </div>
          {slide.items && (
            <div className={`grid gap-3 ${slide.items.length <= 3 ? "grid-cols-1 md:grid-cols-3" : slide.items.length === 4 ? "grid-cols-2" : slide.items.length === 5 ? "grid-cols-2 md:grid-cols-5" : slide.items.length === 6 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {slide.items.map((item, i) => (
                <div key={i} className="rounded-xl p-4 text-center relative overflow-hidden" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                  {item.tag && (
                    <span className="inline-block text-[9px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-full mb-2.5" style={{
                      backgroundColor: item.tagColor || `${BRAND_PURPLE}12`,
                      color: isDark ? BRAND_TEAL : BRAND_PURPLE,
                    }}>
                      {item.tag}
                    </span>
                  )}
                  {item.value && (
                    <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-2.5" style={{ background: `linear-gradient(135deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }}>
                      <span className="text-xs font-bold text-white">{item.value}</span>
                    </div>
                  )}
                  <p className="text-sm font-bold tracking-tight mb-1" style={{ color: textColor }}>{item.label}</p>
                  {item.desc && <p className="text-[11px] leading-snug" style={{ color: mutedColor }}>{item.desc}</p>}
                </div>
              ))}
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-6">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );

    case "quote":
      return (
        <div className="flex flex-col items-center justify-center px-12 py-16 text-center" data-testid="slide-quote">
          <div className="w-20 h-[3px] rounded-full mb-10" style={{ background: `linear-gradient(90deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }} />
          <div className="text-7xl mb-4" style={{ color: isDark ? "rgba(255,255,255,0.08)" : `${BRAND_PURPLE}12`, lineHeight: 1, fontFamily: "Georgia, serif" }}>&ldquo;</div>
          <p className="text-xl md:text-2xl lg:text-[28px] italic leading-relaxed max-w-[700px] mb-10 tracking-tight" style={{ color: textColor }}>
            {slide.quote}
          </p>
          {slide.attribution && (
            <div>
              <div className="w-10 h-[2px] mx-auto mb-4 rounded-full" style={{ background: `linear-gradient(90deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }} />
              <p className="text-sm font-semibold tracking-tight" style={{ color: mutedColor }}>
                — {slide.attribution}
              </p>
            </div>
          )}
        </div>
      );

    case "dark":
      return (
        <div className="px-8 py-10" data-testid="slide-dark">
          <div className="text-center mb-8">
            {slide.overline && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: BRAND_TEAL }}>
                {slide.overline}
              </p>
            )}
            {slide.heading && (
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: "#ffffff" }}>
                {slide.heading}
              </h2>
            )}
            {slide.subheading && (
              <p className="text-base max-w-[680px] mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{slide.subheading}</p>
            )}
          </div>
          {slide.items && (
            <div className={`grid gap-3 ${slide.items.length <= 3 ? "grid-cols-1 md:grid-cols-3" : slide.items.length === 5 ? "grid-cols-2 md:grid-cols-5" : "grid-cols-2 md:grid-cols-4"}`}>
              {slide.items.map((item, i) => {
                const isHighlight = item.color === "highlight";
                return (
                  <div key={i} className="rounded-xl p-4 text-center relative overflow-hidden" style={{
                    backgroundColor: isHighlight ? `${BRAND_PURPLE}30` : "rgba(255,255,255,0.04)",
                    border: isHighlight ? `1px solid ${BRAND_PURPLE}50` : "1px solid rgba(255,255,255,0.06)",
                  }}>
                    {isHighlight && (
                      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }} />
                    )}
                    {item.value && (
                      <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-2.5" style={{
                        background: isHighlight ? `linear-gradient(135deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` : "rgba(255,255,255,0.06)",
                        border: isHighlight ? "none" : "1px solid rgba(255,255,255,0.1)",
                      }}>
                        <span className="text-xs font-bold" style={{ color: isHighlight ? "white" : BRAND_TEAL }}>{item.value}</span>
                      </div>
                    )}
                    <p className="text-xs font-bold uppercase tracking-[0.06em] mb-1" style={{ color: "rgba(255,255,255,0.85)" }}>{item.label}</p>
                    {item.desc && <p className="text-[10px] leading-snug" style={{ color: "rgba(255,255,255,0.45)" }}>{item.desc}</p>}
                  </div>
                );
              })}
            </div>
          )}
          {slide.body && (
            <div className="mt-6 rounded-xl px-5 py-3.5 text-center" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-xs italic leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{slide.body}</p>
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-6">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );

    case "cta":
      return (
        <div className="flex flex-col items-center justify-center px-8 py-10 text-center" data-testid="slide-cta">
          <div className="w-20 h-[3px] rounded-full mb-8" style={{ background: `linear-gradient(90deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }} />
          {slide.overline && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-5" style={{ color: BRAND_TEAL }}>
              {slide.overline}
            </p>
          )}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5 max-w-[700px]" style={{ color: "white", whiteSpace: "pre-line" }}>
            {slide.heading}
          </h2>
          {slide.subheading && (
            <p className="text-base md:text-lg mb-10 max-w-[520px] leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
              {slide.subheading}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="grid grid-cols-1 gap-3 max-w-[480px] w-full mb-10">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-left rounded-xl px-5 py-4 relative overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {item.value && (
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: `linear-gradient(135deg, ${BRAND_PURPLE}, ${BRAND_TEAL})` }}>
                      <span className="text-xs font-bold text-white">{item.value}</span>
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "white" }}>{item.label}</p>
                    {item.desc && <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{item.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="rounded-xl px-8 py-4" style={{
            background: `linear-gradient(135deg, ${BRAND_PURPLE}12, ${BRAND_TEAL}12)`,
            border: `1px solid ${BRAND_PURPLE}18`,
          }}>
            <p className="text-sm font-semibold tracking-tight" style={{ color: "rgba(255,255,255,0.8)" }}>everperform.com</p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>sales@everperform.com</p>
          </div>
        </div>
      );

    case "mixed":
    default:
      return (
        <div className="px-8 py-10" data-testid="slide-mixed">
          <div className="mb-6">
            {slide.overline && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: isDark ? BRAND_TEAL : BRAND_PURPLE }}>
                {slide.overline}
              </p>
            )}
            {slide.heading && (
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3" style={{ color: textColor }}>
                {slide.heading}
              </h2>
            )}
            {slide.subheading && (
              <p className="text-sm mb-1 max-w-[700px] leading-relaxed" style={{ color: mutedColor }}>{slide.subheading}</p>
            )}
          </div>
          {slide.body && (
            <p className="text-sm leading-relaxed mb-6 max-w-[700px]" style={{ color: mutedColor }}>{slide.body}</p>
          )}
          {slide.items && (
            <div className="space-y-2.5 max-w-[700px]">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color || BRAND_PURPLE }} />
                  <div>
                    {item.label && <span className="font-semibold" style={{ color: textColor }}>{item.label}: </span>}
                    {item.desc && <span style={{ color: mutedColor }}>{item.desc}</span>}
                    {item.value && !item.desc && <span style={{ color: mutedColor }}>{item.value}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
          {slide.columns && (
            <div className={`grid grid-cols-1 gap-3 mt-5 ${slide.columns.length === 2 ? "md:grid-cols-2" : slide.columns.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
              {slide.columns.map((col, i) => {
                const accent = pillarColors[i % pillarColors.length];
                return (
                  <div key={i} className="rounded-xl p-4 relative overflow-hidden" style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
                    <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}80)` }} />
                    {col.badge && <span className="inline-block text-[9px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5 rounded-full mb-2" style={{ backgroundColor: `${accent}12`, color: accent }}>{col.badge}</span>}
                    <h3 className="text-sm font-bold tracking-tight mb-1" style={{ color: textColor }}>{col.heading}</h3>
                    {col.body && <p className="text-[11px] leading-relaxed" style={{ color: mutedColor }}>{col.body}</p>}
                    {col.items && (
                      <ul className="space-y-1.5 mt-2">
                        {col.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-1.5 text-[11px] leading-relaxed" style={{ color: mutedColor }}>
                            <span className="mt-0.5 shrink-0" style={{ color: accent }}>✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {slide.imageSrc && (
            <div className="mt-6">
              <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
            </div>
          )}
        </div>
      );
  }
}
