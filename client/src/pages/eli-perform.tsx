import { useEffect, useState } from "react";

export default function EliPerform() {
  const [iframeSrc, setIframeSrc] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const question = params.get("q");
    if (question) {
      setIframeSrc(`https://athlete-insight-hub-wkk.replit.app/dashboard?q=${encodeURIComponent(question)}`);
    } else {
      setIframeSrc("https://athlete-insight-hub-wkk.replit.app/dashboard");
    }
  }, []);

  if (!iframeSrc) return null;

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
