import { useCallback } from 'react';
import { useIntercom } from 'react-use-intercom';

export default function IntercomFloatingButton() {
  const { show } = useIntercom();

  const handleClick = useCallback(() => {
    show();
  }, [show]);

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
