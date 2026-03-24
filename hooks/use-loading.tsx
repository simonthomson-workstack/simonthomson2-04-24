"use client";

import { createContext, useContext, useState, useCallback, useEffect, useRef, ReactNode } from "react";
import { useIsFetching } from "@tanstack/react-query";

interface LoadingContextType {
  isLoading: boolean;
  justCompleted: boolean;
  startLoading: () => void;
  stopLoading: () => void;
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [manualLoading, setManualLoading] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const wasLoadingRef = useRef(false);
  
  const isFetching = useIsFetching();
  const isQueryLoading = isFetching > 0;
  
  const isLoading = manualLoading || isQueryLoading;

  useEffect(() => {
    if (wasLoadingRef.current && !isLoading) {
      setJustCompleted(true);
      const timer = setTimeout(() => {
        setJustCompleted(false);
      }, 600);
      wasLoadingRef.current = isLoading;
      return () => clearTimeout(timer);
    }
    wasLoadingRef.current = isLoading;
  }, [isLoading]);

  const startLoading = useCallback(() => {
    setManualLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    setManualLoading(false);
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoading, justCompleted, startLoading, stopLoading }}>
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (context === undefined) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
}
