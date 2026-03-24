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
    return () => {
      document.body.style.overflow = "";
    };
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

  if (!isOpen) return null;

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  const isDark = slide.bgColor === "dark" || slide.bgColor === "brand" || slide.type === "dark" || slide.type === "cta";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col"
      style={{ backgroundColor: isDark ? "#2D1A55" : "#ffffff" }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-testid="slide-player-overlay"
    >
      <div
        className="absolute top-0 left-0 h-1 transition-all duration-300 ease-out"
        style={{ width: `${progress}%`, backgroundColor: isDark ? "rgba(255,255,255,0.5)" : "hsl(var(--primary))" }}
        data-testid="slide-progress-bar"
      />

      <div className="flex items-center justify-between px-4 py-2 shrink-0" style={{ backgroundColor: isDark ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.03)" }}>
        <div className="flex items-center gap-2">
          <img src={logoIcon} alt="Everperform" className="h-5 w-5" />
          <span className="text-[10px] font-normal tracking-[0.2em] uppercase" style={{ color: isDark ? "rgba(255,255,255,0.7)" : "#333" }}>
            Everperform
          </span>
          <span className="text-[10px] mx-2" style={{ color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.2)" }}>|</span>
          <span className="text-[10px]" style={{ color: isDark ? "rgba(255,255,255,0.5)" : "#666" }}>{deckTitle}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-medium mr-2" style={{ color: isDark ? "rgba(255,255,255,0.6)" : "#666" }} data-testid="slide-counter">
            {currentSlide + 1} of {totalSlides}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreen}
            className="h-7 w-7 p-0"
            style={{ color: isDark ? "rgba(255,255,255,0.7)" : "#666" }}
            data-testid="button-fullscreen"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            className="h-7 w-7 p-0"
            style={{ color: isDark ? "rgba(255,255,255,0.7)" : "#666" }}
            data-testid="button-close-presentation"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative overflow-hidden px-4">
        <button
          onClick={goPrev}
          disabled={currentSlide === 0}
          className="absolute left-2 md:left-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all disabled:opacity-20"
          style={{
            backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)",
            color: isDark ? "white" : "#333",
          }}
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
          className="absolute right-2 md:right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all disabled:opacity-20"
          style={{
            backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)",
            color: isDark ? "white" : "#333",
          }}
          data-testid="button-next-slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="shrink-0 px-4 py-2 flex items-center justify-center gap-1.5 overflow-x-auto" style={{ backgroundColor: isDark ? "rgba(0,0,0,0.2)" : "rgba(0,0,0,0.03)" }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className="w-2 h-2 rounded-full transition-all shrink-0"
            style={{
              backgroundColor: i === currentSlide
                ? (isDark ? "white" : "hsl(var(--primary))")
                : (isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)"),
              transform: i === currentSlide ? "scale(1.3)" : "scale(1)",
            }}
            data-testid={`slide-dot-${i}`}
          />
        ))}
      </div>
    </div>
  );
}

function SlideRenderer({ slide }: { slide: SlideData }) {
  const isDark = slide.bgColor === "dark" || slide.bgColor === "brand" || slide.type === "dark" || slide.type === "cta";
  const textColor = isDark ? "white" : "#1a1a2e";
  const mutedColor = isDark ? "rgba(255,255,255,0.6)" : "#666";
  const subtleColor = isDark ? "rgba(255,255,255,0.4)" : "#999";

  switch (slide.type) {
    case "title":
      return (
        <div className="text-center px-8 py-12" data-testid="slide-title">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-4" style={{ color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
              {slide.overline}
            </p>
          )}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5" style={{ color: textColor }}>
            {slide.heading}
          </h1>
          {slide.subheading && (
            <p className="text-base md:text-lg max-w-[640px] mx-auto leading-relaxed" style={{ color: mutedColor }}>
              {slide.subheading}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="flex items-center justify-center gap-8 mt-10">
              {slide.items.map((item, i) => (
                <div key={i} className="text-center">
                  <p className="text-sm font-bold" style={{ color: item.color || textColor }}>{item.label}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: mutedColor }}>{item.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "content":
      return (
        <div className={`px-8 py-10 ${slide.layout === "centered" ? "text-center" : ""}`} data-testid="slide-content">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-4" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base md:text-lg mb-6 max-w-[700px]" style={{ color: mutedColor }}>
              {slide.subheading}
            </p>
          )}
          {slide.body && (
            <p className="text-sm md:text-base leading-relaxed mb-6 max-w-[700px]" style={{ color: mutedColor }}>
              {slide.body}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="space-y-3 max-w-[700px]">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color || "hsl(var(--primary))" }} />
                  <div>
                    {item.label && <span className="font-semibold" style={{ color: textColor }}>{item.label}</span>}
                    {item.label && item.desc && <span style={{ color: mutedColor }}> — </span>}
                    {item.desc && <span style={{ color: mutedColor }}>{item.desc}</span>}
                    {!item.label && !item.desc && item.value && <span style={{ color: mutedColor }}>{item.value}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "stats":
      return (
        <div className="px-8 py-10" data-testid="slide-stats">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-8" style={{ color: mutedColor }}>{slide.subheading}</p>
          )}
          {slide.items && (
            <div className={`grid gap-4 ${slide.items.length <= 3 ? 'grid-cols-3' : slide.items.length === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 md:grid-cols-4'}`}>
              {slide.items.map((item, i) => (
                <div
                  key={i}
                  className="text-center p-5 rounded-xl"
                  style={{ backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(99,66,168,0.06)" }}
                >
                  <p className="text-2xl md:text-3xl font-bold mb-1" style={{ color: item.color || "hsl(var(--primary))" }}>
                    {item.value}
                  </p>
                  <p className="text-xs leading-tight" style={{ color: mutedColor }}>{item.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "split":
      return (
        <div className="px-8 py-10" data-testid="slide-split">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-6" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.columns && (
            <div className={`grid grid-cols-1 md:grid-cols-${slide.columns.length} gap-5`}>
              {slide.columns.map((col, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5"
                  style={{ backgroundColor: isDark ? "rgba(255,255,255,0.06)" : (col.color || "rgba(0,0,0,0.02)"), border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.08)" }}
                >
                  {col.badge && (
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded mb-2" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(99,66,168,0.1)", color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
                      {col.badge}
                    </span>
                  )}
                  <h3 className="text-base md:text-lg font-bold mb-2" style={{ color: textColor }}>
                    {col.heading}
                  </h3>
                  {col.body && <p className="text-sm mb-3" style={{ color: mutedColor }}>{col.body}</p>}
                  {col.items && (
                    <ul className="space-y-1.5">
                      {col.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm" style={{ color: mutedColor }}>
                          <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "grid":
      return (
        <div className="px-8 py-10" data-testid="slide-grid">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-6" style={{ color: mutedColor }}>{slide.subheading}</p>
          )}
          {slide.items && (
            <div className={`grid gap-3 ${slide.items.length <= 3 ? 'grid-cols-1 md:grid-cols-3' : slide.items.length === 4 ? 'grid-cols-2' : slide.items.length === 5 ? 'grid-cols-2 md:grid-cols-5' : slide.items.length === 6 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
              {slide.items.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4 text-center"
                  style={{ backgroundColor: isDark ? "rgba(255,255,255,0.06)" : (item.color || "rgba(0,0,0,0.02)"), border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)" }}
                >
                  {item.tag && (
                    <span
                      className="inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded mb-2"
                      style={{ backgroundColor: item.tagColor || "rgba(99,66,168,0.1)", color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}
                    >
                      {item.tag}
                    </span>
                  )}
                  {item.value && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: isDark ? "rgba(167,139,250,0.2)" : "hsl(var(--primary))", color: isDark ? "#c4b5fd" : "white" }}>
                      <span className="text-xs font-bold">{item.value}</span>
                    </div>
                  )}
                  <p className="text-sm font-bold mb-1" style={{ color: textColor }}>{item.label}</p>
                  {item.desc && <p className="text-[11px] leading-tight" style={{ color: mutedColor }}>{item.desc}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "quote":
      return (
        <div className="flex flex-col items-center justify-center px-12 py-16 text-center" data-testid="slide-quote">
          <div className="text-5xl mb-6" style={{ color: isDark ? "rgba(255,255,255,0.2)" : "rgba(99,66,168,0.15)" }}>"</div>
          <p className="text-lg md:text-2xl italic leading-relaxed max-w-[700px] mb-6" style={{ color: textColor }}>
            {slide.quote}
          </p>
          {slide.attribution && (
            <p className="text-sm font-semibold" style={{ color: mutedColor }}>
              — {slide.attribution}
            </p>
          )}
        </div>
      );

    case "dark":
      return (
        <div className="px-8 py-10" data-testid="slide-dark">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: "#c4b5fd" }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: "white" }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>{slide.subheading}</p>
          )}
          {slide.items && (
            <div className={`grid gap-3 ${slide.items.length <= 3 ? 'grid-cols-1 md:grid-cols-3' : slide.items.length === 5 ? 'grid-cols-2 md:grid-cols-5' : 'grid-cols-2 md:grid-cols-4'}`}>
              {slide.items.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl p-4 text-center"
                  style={{ backgroundColor: item.color === "highlight" ? "rgba(232,91,74,0.9)" : "rgba(255,255,255,0.06)" }}
                >
                  {item.value && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: item.color === "highlight" ? "white" : "rgba(167,139,250,0.2)", color: item.color === "highlight" ? "#E85B4A" : "#c4b5fd" }}>
                      <span className="text-xs font-bold">{item.value}</span>
                    </div>
                  )}
                  <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: "rgba(255,255,255,0.9)" }}>{item.label}</p>
                  {item.desc && <p className="text-[10px] leading-tight" style={{ color: "rgba(255,255,255,0.5)" }}>{item.desc}</p>}
                </div>
              ))}
            </div>
          )}
          {slide.body && (
            <div className="mt-6 rounded-xl px-5 py-3 text-center" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
              <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.4)" }}>{slide.body}</p>
            </div>
          )}
        </div>
      );

    case "cta":
      return (
        <div className="flex flex-col items-center justify-center px-8 py-12 text-center" data-testid="slide-cta">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-4" style={{ color: "#c4b5fd" }}>
              {slide.overline}
            </p>
          )}
          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-[700px]" style={{ color: "white" }}>
            {slide.heading}
          </h2>
          {slide.subheading && (
            <p className="text-base md:text-lg mb-8 max-w-[500px]" style={{ color: "rgba(255,255,255,0.6)" }}>
              {slide.subheading}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="grid grid-cols-1 gap-3 max-w-[500px] w-full mb-8">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-left rounded-xl p-4" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
                  {item.value && <span className="text-xs font-bold shrink-0 mt-0.5" style={{ color: "#c4b5fd" }}>{item.value}</span>}
                  <div>
                    <p className="text-sm font-bold" style={{ color: "white" }}>{item.label}</p>
                    {item.desc && <p className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{item.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4">
            <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>everperform.com</p>
            <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>sales@everperform.com</p>
          </div>
        </div>
      );

    case "mixed":
    default:
      return (
        <div className="px-8 py-10" data-testid="slide-mixed">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: isDark ? "#c4b5fd" : "hsl(var(--primary))" }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-4" style={{ color: mutedColor }}>{slide.subheading}</p>
          )}
          {slide.body && (
            <p className="text-sm leading-relaxed mb-6 max-w-[700px]" style={{ color: mutedColor }}>{slide.body}</p>
          )}
          {slide.items && (
            <div className="space-y-2.5 max-w-[700px]">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color || "hsl(var(--primary))" }} />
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
            <div className={`grid grid-cols-1 md:grid-cols-${Math.min(slide.columns.length, 3)} gap-4 mt-6`}>
              {slide.columns.map((col, i) => (
                <div key={i} className="rounded-xl p-4" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.06)" : (col.color || "rgba(0,0,0,0.02)"), border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)" }}>
                  {col.badge && <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded mb-2" style={{ backgroundColor: "rgba(99,66,168,0.1)", color: "hsl(var(--primary))" }}>{col.badge}</span>}
                  <h3 className="text-sm font-bold mb-1" style={{ color: textColor }}>{col.heading}</h3>
                  {col.body && <p className="text-xs" style={{ color: mutedColor }}>{col.body}</p>}
                  {col.items && (
                    <ul className="space-y-1 mt-2">
                      {col.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-1.5 text-xs" style={{ color: mutedColor }}>
                          <span className="text-emerald-500 mt-0 shrink-0">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      );
  }
}
