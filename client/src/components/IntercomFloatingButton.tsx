import { useCallback } from 'react';
import { useIntercom } from 'react-use-intercom';
import { useLocation } from 'wouter';

const HIDDEN_ROUTES = ['/eli/perform'];

export default function IntercomFloatingButton() {
  const { show } = useIntercom();
  const [location] = useLocation();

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
