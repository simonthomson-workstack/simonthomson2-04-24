export default function EliPerform() {
  return (
    <iframe
      src="https://athlete-insight-hub-wkk.replit.app/dashboard"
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
