'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled app error:', error);
  }, [error]);

  return (
    <section className="min-h-screen flex items-center justify-center bg-[var(--void)] text-[var(--ivory)] p-6">
      <div className="max-w-md text-center">
        <p className="t-label text-gold">Error</p>
        <h1 className="t-h3 mt-2">An unexpected error occurred.</h1>
        <p className="mt-3 t-small text-[var(--sage)]">
          Please try again or return to the home page.
        </p>
        <div className="mt-6 flex items-center justify-center gap-4">
          <Button
            variant="primary"
            arrow="none"
            onClick={() => reset()}
          >
            Retry
          </Button>
          <Button
            variant="secondary"
            arrow="none"
            href="/"
          >
            Home
          </Button>
        </div>
      </div>
    </section>
  );
}

