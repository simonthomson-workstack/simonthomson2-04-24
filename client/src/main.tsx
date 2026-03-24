import { createRoot } from "react-dom/client";
import posthog from "posthog-js";
import { PostHogProvider } from "@posthog/react";
import { IntercomProvider } from "react-use-intercom";
import App from "./App";
import "./index.css";
import IntercomFloatingButton from "./components/IntercomFloatingButton";

const posthogKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;
const intercomAppId = import.meta.env.VITE_PUBLIC_INTERCOM_APP_ID;
if (posthogKey) {
  posthog.init(posthogKey, {
    api_host: posthogHost,
    capture_pageview: true,
    capture_pageleave: true,
  });

  posthog.register({ source: "website" });
}

const app = intercomAppId ? (
  <PostHogProvider client={posthog}>
    <IntercomProvider
      appId={intercomAppId}
      autoBoot
      autoBootProps={{ hideDefaultLauncher: true }}
      initializeDelay={500}
    >
      <App />
      <IntercomFloatingButton />
    </IntercomProvider>
  </PostHogProvider>
) : (
  <PostHogProvider client={posthog}>
    <App />
  </PostHogProvider>
);

createRoot(document.getElementById("root")!).render(app);
