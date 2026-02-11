import posthog from "posthog-js";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import heroBg from "@assets/download_1770234080059.webp";
import heroVideo from "@assets/Website_main_video_1770731900043.mp4";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const videoScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const showVideo = () => setVideoReady(true);

    const onLoadedData = () => {
      showVideo();
      video.play().catch(() => {});
    };

    const onError = () => {
      showVideo();
    };

    const onStalled = () => {
      if (video.readyState >= 2) {
        showVideo();
      }
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("canplay", showVideo);
    video.addEventListener("error", onError);
    video.addEventListener("stalled", onStalled);

    if (video.readyState >= 2) {
      showVideo();
      video.play().catch(() => {});
    }

    const fallbackTimer = setTimeout(() => {
      showVideo();
      if (video.paused) {
        video.play().catch(() => {});
      }
    }, 5000);

    return () => {
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("canplay", showVideo);
      video.removeEventListener("error", onError);
      video.removeEventListener("stalled", onStalled);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100vh] flex flex-col overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/60" />
        <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      </div>

      <div className="container relative px-4 md:px-6 z-10 flex-1 flex flex-col justify-center pt-28 md:pt-36 pb-12">
        <div className="grid lg:grid-cols-[1fr,auto] gap-10 lg:gap-14 items-start">
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-white/10 text-white/90 backdrop-blur-sm border border-white/10">
                The AI-Powered Workforce Intelligence Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-8 text-white leading-[1.08]"
              data-testid="hero-heading"
            >
              <span className="text-glimmer-alt">
                Trust
              </span>{" "}
              through transparency.
              <br />
              <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
                Performance
              </span>{" "}
              through <span className="text-glimmer">insight.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed"
              data-testid="hero-tagline"
            >
              Trust builds psychological safety. Safety builds engagement and wellbeing. Engagement drives productivity.
            </motion.p>

          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            style={{ scale: videoScale }}
            className="relative w-full lg:w-[575px] xl:w-[641px] lg:mt-[68px] origin-top self-start"
            data-testid="demo-preview"
          >
            <div className="metallic-border-glimmer shadow-2xl">
              <div className="relative bg-black">
                <video
                  ref={videoRef}
                  src={heroVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Everperform platform demonstration"
                  className={`w-full aspect-video object-cover transition-opacity duration-500 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
                  style={{ filter: 'saturate(1.1) hue-rotate(-10deg)' }}
                />
                {!videoReady && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-white/30 border-t-white/80 rounded-full animate-spin" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/20 pointer-events-none" />
              </div>
            </div>
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-primary/20 rounded-full blur-[60px]" />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex justify-end mt-4"
            >
              <Link href="/demo" onClick={() => posthog.capture('cta_clicked', { cta_name: 'create_demo', location: 'hero' })}>
                <Button
                  variant="secondary"
                  size="lg"
                  className="gap-2 rounded-full px-8 text-base"
                  data-testid="button-hero-create-demo"
                >
                  Create your demo
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
