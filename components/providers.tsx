"use client";

import { useEffect } from "react";
import posthog from "posthog-js";
import { PostHogProvider } from "@posthog/react";
import { IntercomProvider } from "react-use-intercom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/components/theme-provider";
import { LoadingProvider } from "@/hooks/use-loading";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "@/lib/queryClient";

export function Providers({ children }: { children: React.ReactNode }) {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  const intercomAppId = process.env.NEXT_PUBLIC_INTERCOM_APP_ID;

  useEffect(() => {
    if (posthogKey) {
      posthog.init(posthogKey, {
        api_host: posthogHost,
        capture_pageview: true,
        capture_pageleave: true,
      });
      posthog.register({ source: "website" });
    }
  }, [posthogKey, posthogHost]);

  const content = (
    <ThemeProvider defaultTheme="light" storageKey="everperform-theme">
      <QueryClientProvider client={queryClient}>
        <LoadingProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </LoadingProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );

  if (intercomAppId) {
    return (
      <PostHogProvider client={posthog}>
        <IntercomProvider
          appId={intercomAppId}
          autoBoot
          autoBootProps={{ hideDefaultLauncher: true }}
          initializeDelay={500}
        >
          {content}
        </IntercomProvider>
      </PostHogProvider>
    );
  }

  return (
    <PostHogProvider client={posthog}>
      {content}
    </PostHogProvider>
  );
}
