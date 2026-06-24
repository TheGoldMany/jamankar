"use client";

import { useState } from "react";

interface Props {
  src?: string;
  alt: string;
  className?: string;
}

/**
 * Image with a graceful branded fallback when the URL is missing or fails to
 * load (e.g. user-uploaded car without a photo, or an unreachable remote URL).
 */
export function CarImage({ src, alt, className = "" }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-ink-700 to-ink-900 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 24 24" className="h-12 w-12 text-white/15" fill="currentColor" aria-hidden>
          <path d="M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11h.5a1.5 1.5 0 011.5 1.5V17a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1H6v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-4.5A1.5 1.5 0 014.5 11H5zm2.2-1h9.6l-1-3H8.2l-1 3zM6.5 14a1 1 0 100-2 1 1 0 000 2zm11 0a1 1 0 100-2 1 1 0 000 2z" />
        </svg>
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
