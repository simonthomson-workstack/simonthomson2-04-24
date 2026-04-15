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

  const bgStyle = slide.bgColor === "brand"
    ? { background: "linear-gradient(135deg, #0a0e17 0%, #1a1040 40%, #0d2a3a 70%, #0a0e17 100%)" }
    : isDark
      ? { background: "linear-gradient(135deg, #1a0e30 0%, #2D1A55 50%, #1a1040 100%)" }
      : { backgroundColor: "#ffffff" };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col"
      style={bgStyle}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-testid="slide-player-overlay"
    >
      {slide.bgColor === "brand" && (
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 30% 20%, rgba(56,49,250,0.2), transparent 50%), radial-gradient(circle at 75% 75%, rgba(62,168,174,0.15), transparent 50%)" }} />
      )}

      <div
        className="absolute top-0 left-0 h-1 transition-all duration-300 ease-out z-[101]"
        style={{ width: `${progress}%`, background: isDark ? "linear-gradient(90deg, #3831FA, #3EA8AE)" : "linear-gradient(90deg, #3831FA, #3EA8AE)" }}
        data-testid="slide-progress-bar"
      />

      <div className="flex items-center justify-between px-4 py-2 shrink-0 relative z-10" style={{ backgroundColor: isDark ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.03)" }}>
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

      <div className="flex-1 flex items-center justify-center relative overflow-hidden px-4 z-10">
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

      <div className="shrink-0 px-4 py-2 flex items-center justify-center gap-1.5 overflow-x-auto relative z-10" style={{ backgroundColor: isDark ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.03)" }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className="w-2 h-2 rounded-full transition-all shrink-0"
            style={{
              backgroundColor: i === currentSlide
                ? (isDark ? "white" : "#3831FA")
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

function DeviceFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative mx-auto" style={{ maxWidth: 640 }}>
      <div className="rounded-lg overflow-hidden" style={{ border: "4px solid #1a1a2e", boxShadow: "0 12px 40px rgba(0,0,0,0.2)" }}>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a2e]">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-green-400/70" />
          <span className="ml-auto text-[8px] text-white/30 font-mono">everperform.com</span>
        </div>
        <img src={src} alt={alt} className="w-full block" />
      </div>
    </div>
  );
}

function SlideRenderer({ slide }: { slide: SlideData }) {
  const isDark = slide.bgColor === "dark" || slide.bgColor === "brand" || slide.type === "dark" || slide.type === "cta";
  const textColor = isDark ? "white" : "#1a1a2e";
  const mutedColor = isDark ? "rgba(255,255,255,0.65)" : "#555";
  const subtleColor = isDark ? "rgba(255,255,255,0.4)" : "#999";
  const accentPurple = "#3831FA";
  const accentTeal = "#3EA8AE";

  switch (slide.type) {
    case "title":
      return (
        <div className="text-center px-8 py-12" data-testid="slide-title">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-5" style={{ color: isDark ? accentTeal : accentPurple }}>
              {slide.overline}
            </p>
          )}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: textColor, whiteSpace: "pre-line" }}>
            {slide.heading}
          </h1>
          {slide.subheading && (
            <p className="text-base md:text-lg max-w-[640px] mx-auto leading-relaxed mb-8" style={{ color: mutedColor }}>
              {slide.subheading}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="flex items-center justify-center gap-10 mt-8">
              {slide.items.map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: isDark ? `${item.color}20` : `${item.color}15`, border: `2px solid ${item.color}40` }}>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  </div>
                  <p className="text-sm font-bold" style={{ color: textColor }}>{item.label}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: mutedColor }}>{item.desc}</p>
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
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: isDark ? accentTeal : accentPurple }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-4" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className={`text-base md:text-lg mb-6 ${slide.layout === "centered" ? "mx-auto" : ""} max-w-[700px]`} style={{ color: mutedColor }}>
              {slide.subheading}
            </p>
          )}
          {slide.body && (
            <p className={`text-sm md:text-base leading-relaxed mb-6 ${slide.layout === "centered" ? "mx-auto" : ""} max-w-[700px]`} style={{ color: mutedColor }}>
              {slide.body}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className={`${slide.layout === "centered" ? "flex items-center justify-center gap-8 mt-6" : "space-y-3 max-w-[700px]"}`}>
              {slide.items.map((item, i) => (
                slide.layout === "centered" ? (
                  <div key={i} className="text-center px-5 py-4 rounded-xl" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.06)" : `${item.color}08`, border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : `${item.color}20`}` }}>
                    <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: item.color }} />
                    <p className="text-sm font-bold" style={{ color: textColor }}>{item.label}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: mutedColor }}>{item.desc}</p>
                  </div>
                ) : (
                  <div key={i} className="flex items-start gap-3">
                    <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color || accentPurple }} />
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
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: isDark ? accentTeal : accentPurple }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-8 max-w-[700px]" style={{ color: mutedColor }}>{slide.subheading}</p>
          )}
          {slide.items && (
            <div className={`grid gap-4 ${slide.items.length <= 3 ? 'grid-cols-3' : slide.items.length === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 md:grid-cols-4'}`}>
              {slide.items.map((item, i) => (
                <div
                  key={i}
                  className="text-center p-6 rounded-xl relative overflow-hidden"
                  style={{
                    backgroundColor: isDark ? "rgba(255,255,255,0.06)" : "#fafafa",
                    border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${item.color || accentPurple}, ${accentTeal})` }} />
                  <p className="text-3xl md:text-4xl font-extrabold mb-2" style={{ color: item.color || accentPurple }}>
                    {item.value}
                  </p>
                  <p className="text-xs leading-tight font-medium" style={{ color: mutedColor }}>{item.label}</p>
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
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3 text-center" style={{ color: isDark ? accentTeal : accentPurple }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3 text-center" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-6 text-center max-w-[700px] mx-auto" style={{ color: mutedColor }}>{slide.subheading}</p>
          )}
          {slide.imageSrc && (
            <DeviceFrame src={slide.imageSrc} alt={slide.imageAlt || "Platform"} />
          )}
        </div>
      );

    case "split":
      return (
        <div className="px-8 py-10" data-testid="slide-split">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: isDark ? accentTeal : accentPurple }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-6" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.columns && (
            <div className={`grid grid-cols-1 gap-5 ${slide.columns.length === 2 ? "md:grid-cols-2" : slide.columns.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
              {slide.columns.map((col, i) => {
                const borderColors = [accentPurple, accentTeal, "#f59e0b", "#10b981"];
                const borderColor = borderColors[i % borderColors.length];
                return (
                  <div
                    key={i}
                    className="rounded-xl p-5 relative overflow-hidden"
                    style={{
                      backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#fafafa",
                      border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-0.5" style={{ backgroundColor: borderColor }} />
                    {col.badge && (
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full mb-3" style={{ backgroundColor: isDark ? "rgba(255,255,255,0.08)" : `${borderColor}12`, color: isDark ? accentTeal : borderColor }}>
                        {col.badge}
                      </span>
                    )}
                    <h3 className="text-base md:text-lg font-bold mb-2" style={{ color: textColor }}>
                      {col.heading}
                    </h3>
                    {col.body && <p className="text-sm mb-3 leading-relaxed" style={{ color: mutedColor }}>{col.body}</p>}
                    {col.items && (
                      <ul className="space-y-2">
                        {col.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm" style={{ color: mutedColor }}>
                            <span className="mt-1 shrink-0 w-1 h-1 rounded-full" style={{ backgroundColor: borderColor }} />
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
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: isDark ? accentTeal : accentPurple }}>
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
                  className="rounded-xl p-4 text-center relative overflow-hidden"
                  style={{
                    backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#fafafa",
                    border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  {item.tag && (
                    <span
                      className="inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2"
                      style={{ backgroundColor: item.tagColor || `${accentPurple}15`, color: isDark ? accentTeal : accentPurple }}
                    >
                      {item.tag}
                    </span>
                  )}
                  {item.value && (
                    <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-2" style={{ background: `linear-gradient(135deg, ${accentPurple}, ${accentTeal})` }}>
                      <span className="text-xs font-bold text-white">{item.value}</span>
                    </div>
                  )}
                  <p className="text-sm font-bold mb-1" style={{ color: textColor }}>{item.label}</p>
                  {item.desc && <p className="text-[11px] leading-tight" style={{ color: mutedColor }}>{item.desc}</p>}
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
          <div className="w-16 h-1 rounded-full mb-8" style={{ background: `linear-gradient(90deg, ${accentPurple}, ${accentTeal})` }} />
          <div className="text-6xl font-serif mb-4" style={{ color: isDark ? "rgba(255,255,255,0.15)" : `${accentPurple}18`, lineHeight: 1 }}>&ldquo;</div>
          <p className="text-xl md:text-2xl italic leading-relaxed max-w-[700px] mb-8" style={{ color: textColor }}>
            {slide.quote}
          </p>
          {slide.attribution && (
            <div>
              <div className="w-8 h-0.5 mx-auto mb-3 rounded-full" style={{ backgroundColor: accentPurple }} />
              <p className="text-sm font-semibold" style={{ color: mutedColor }}>
                — {slide.attribution}
              </p>
            </div>
          )}
        </div>
      );

    case "dark":
      return (
        <div className="px-8 py-10" data-testid="slide-dark">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: accentTeal }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: "white" }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-base mb-6 max-w-[700px]" style={{ color: "rgba(255,255,255,0.65)" }}>{slide.subheading}</p>
          )}
          {slide.items && (
            <div className={`grid gap-3 ${slide.items.length <= 3 ? 'grid-cols-1 md:grid-cols-3' : slide.items.length === 5 ? 'grid-cols-2 md:grid-cols-5' : 'grid-cols-2 md:grid-cols-4'}`}>
              {slide.items.map((item, i) => {
                const isHighlight = item.color === "highlight";
                return (
                  <div
                    key={i}
                    className="rounded-xl p-4 text-center relative overflow-hidden"
                    style={{
                      backgroundColor: isHighlight ? "rgba(56,49,250,0.25)" : "rgba(255,255,255,0.05)",
                      border: isHighlight ? `1px solid ${accentPurple}60` : "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    {isHighlight && (
                      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg, ${accentPurple}, ${accentTeal})` }} />
                    )}
                    {item.value && (
                      <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-2" style={{
                        background: isHighlight ? `linear-gradient(135deg, ${accentPurple}, ${accentTeal})` : "rgba(255,255,255,0.08)",
                        border: isHighlight ? "none" : "1px solid rgba(255,255,255,0.12)",
                      }}>
                        <span className="text-xs font-bold" style={{ color: isHighlight ? "white" : accentTeal }}>{item.value}</span>
                      </div>
                    )}
                    <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: "rgba(255,255,255,0.9)" }}>{item.label}</p>
                    {item.desc && <p className="text-[10px] leading-tight" style={{ color: "rgba(255,255,255,0.5)" }}>{item.desc}</p>}
                  </div>
                );
              })}
            </div>
          )}
          {slide.body && (
            <div className="mt-6 rounded-xl px-5 py-3 text-center" style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-xs italic" style={{ color: "rgba(255,255,255,0.5)" }}>{slide.body}</p>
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
        <div className="flex flex-col items-center justify-center px-8 py-12 text-center" data-testid="slide-cta">
          <div className="w-16 h-1 rounded-full mb-6" style={{ background: `linear-gradient(90deg, ${accentPurple}, ${accentTeal})` }} />
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-4" style={{ color: accentTeal }}>
              {slide.overline}
            </p>
          )}
          <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-[700px]" style={{ color: "white", whiteSpace: "pre-line" }}>
            {slide.heading}
          </h2>
          {slide.subheading && (
            <p className="text-base md:text-lg mb-8 max-w-[500px]" style={{ color: "rgba(255,255,255,0.65)" }}>
              {slide.subheading}
            </p>
          )}
          {slide.items && slide.items.length > 0 && (
            <div className="grid grid-cols-1 gap-3 max-w-[500px] w-full mb-8">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-left rounded-xl p-4 relative overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {item.value && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: `linear-gradient(135deg, ${accentPurple}, ${accentTeal})` }}>
                      <span className="text-xs font-bold text-white">{item.value}</span>
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold" style={{ color: "white" }}>{item.label}</p>
                    {item.desc && <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>{item.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 rounded-xl px-6 py-3" style={{ background: `linear-gradient(135deg, ${accentPurple}15, ${accentTeal}15)`, border: `1px solid ${accentPurple}20` }}>
            <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.8)" }}>everperform.com</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>sales@everperform.com</p>
          </div>
        </div>
      );

    case "mixed":
    default:
      return (
        <div className="px-8 py-10" data-testid="slide-mixed">
          {slide.overline && (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-3" style={{ color: isDark ? accentTeal : accentPurple }}>
              {slide.overline}
            </p>
          )}
          {slide.heading && (
            <h2 className="text-2xl md:text-4xl font-bold mb-3" style={{ color: textColor }}>
              {slide.heading}
            </h2>
          )}
          {slide.subheading && (
            <p className="text-sm mb-4 max-w-[700px]" style={{ color: mutedColor }}>{slide.subheading}</p>
          )}
          {slide.body && (
            <p className="text-sm leading-relaxed mb-6 max-w-[700px]" style={{ color: mutedColor }}>{slide.body}</p>
          )}
          {slide.items && (
            <div className="space-y-2.5 max-w-[700px]">
              {slide.items.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: item.color || accentPurple }} />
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
<<<<<<< HEAD
            <div className={`grid grid-cols-1 gap-3 mt-4 ${slide.columns.length === 2 ? "md:grid-cols-2" : slide.columns.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"}`}>
=======
            <div className={`grid grid-cols-1 md:grid-cols-${Math.min(slide.columns.length, 4)} gap-3 mt-4`}>
>>>>>>> 582df8e (Saved your changes before starting work)
              {slide.columns.map((col, i) => {
                const borderColors = [accentPurple, accentTeal, "#f59e0b", "#10b981"];
                const borderColor = borderColors[i % borderColors.length];
                return (
                  <div key={i} className="rounded-xl p-4 relative overflow-hidden" style={{
                    backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "#fafafa",
                    border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.05)",
                  }}>
                    <div className="absolute top-0 left-0 right-0 h-0.5" style={{ backgroundColor: borderColor }} />
                    {col.badge && <span className="inline-block text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2" style={{ backgroundColor: `${borderColor}15`, color: borderColor }}>{col.badge}</span>}
                    <h3 className="text-sm font-bold mb-1" style={{ color: textColor }}>{col.heading}</h3>
                    {col.body && <p className="text-[11px] leading-relaxed" style={{ color: mutedColor }}>{col.body}</p>}
                    {col.items && (
                      <ul className="space-y-1 mt-2">
                        {col.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-1.5 text-[11px]" style={{ color: mutedColor }}>
                            <span className="mt-0.5 shrink-0" style={{ color: borderColor }}>✓</span>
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
