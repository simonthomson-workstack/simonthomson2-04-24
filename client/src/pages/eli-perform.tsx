import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function EliPerform() {
  usePageMeta({
    title: "Perform | Everperform",
    description: "Everperform performance dashboard.",
    noIndex: true,
  });

  const [iframeSrc, setIframeSrc] = useState("");
  const [isVerifying, setIsVerifying] = useState(true);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const prevBodyBg = document.body.style.backgroundColor;
    const prevRootBg = root.style.backgroundColor;
    document.body.style.backgroundColor = "#000";
    root.style.backgroundColor = "#000";
    return () => {
      document.body.style.backgroundColor = prevBodyBg;
      root.style.backgroundColor = prevRootBg;
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("eli_access_token");
    if (!token) {
      setLocation("/eli");
      return;
    }

    fetch("/api/eli-verify-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.valid) {
          localStorage.removeItem("eli_access_token");
          setLocation("/eli");
          return;
        }

        setIsVerifying(false);
        const params = new URLSearchParams(window.location.search);
        const question = params.get("q");
        if (question) {
          setIframeSrc(`https://athlete-insight-hub-wkk.replit.app/dashboard?q=${encodeURIComponent(question)}`);
        } else {
          setIframeSrc("https://athlete-insight-hub-wkk.replit.app/dashboard");
        }
      })
      .catch(() => {
        setLocation("/eli");
      });
  }, [setLocation]);

  if (isVerifying || !iframeSrc) return null;

  return (
    <iframe
      src={iframeSrc}
      data-testid="iframe-eli-perform"
      style={{
        width: "100vw",
        height: "100vh",
        border: "none",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 50,
      }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
      title="Eli Perform - Athlete Performance Dashboard"
    />
  );
}
