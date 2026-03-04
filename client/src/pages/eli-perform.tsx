import { useEffect, useState } from "react";

export default function EliPerform() {
  const [iframeSrc, setIframeSrc] = useState("https://athlete-insight-hub-wkk.replit.app/dashboard");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const question = params.get("q");
    if (question) {
      setIframeSrc(`https://athlete-insight-hub-wkk.replit.app/dashboard?q=${encodeURIComponent(question)}`);
    }
  }, []);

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
