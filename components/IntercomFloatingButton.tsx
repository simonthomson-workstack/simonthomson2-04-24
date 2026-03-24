"use client";

import { useCallback, Component, type ReactNode } from 'react';
import { useIntercom } from 'react-use-intercom';
import { usePathname } from 'next/navigation';

const HIDDEN_ROUTES = ['/eli/perform'];

class IntercomBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() { return this.state.hasError ? null : this.props.children; }
}

function IntercomButtonInner() {
  const { show } = useIntercom();
  const location = usePathname();

  const handleClick = useCallback(() => {
    show();
  }, [show]);

  if (HIDDEN_ROUTES.includes(location)) {
    return null;
  }

  return (
    <button
      className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
      aria-label="Open help chat"
      onClick={handleClick}
    >
      <img src="/logo-small.svg" alt="Help" width={24} height={24} />
    </button>
  );
}

export default function IntercomFloatingButton() {
  return (
    <IntercomBoundary>
      <IntercomButtonInner />
    </IntercomBoundary>
  );
}
