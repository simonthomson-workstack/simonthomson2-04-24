"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function EliTeamsPerform() {
  const [iframeSrc, setIframeSrc] = useState("");
  const [isVerifying, setIsVerifying] = useState(true);
  const router = useRouter();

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
      router.push("/eli");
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
          router.push("/eli");
          return;
        }

        setIsVerifying(false);
        const params = new URLSearchParams(window.location.search);
        const question = params.get("q");
        if (question) {
          setIframeSrc(`https://email-sentiment-score.replit.app?q=${encodeURIComponent(question)}`);
        } else {
          setIframeSrc("https://email-sentiment-score.replit.app");
        }
      })
      .catch(() => {
        router.push("/eli");
      });
  }, [router]);

  if (isVerifying || !iframeSrc) return null;

  return (
    <iframe
      src={iframeSrc}
      data-testid="iframe-eli-teams-perform"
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
      title="Eli Teams Perform"
    />
  );
}
