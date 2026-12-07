import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackTone?: 'burgundy' | 'obsidian' | 'cream';
}

export function EditorialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  fallbackTone = 'burgundy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const toneClasses =
      fallbackTone === 'obsidian'
        ? 'bg-light-inverse-surface text-light-inverse-on-surface'
        : fallbackTone === 'cream'
          ? 'bg-light-surface-container text-light-on-surface'
          : 'bg-light-primary text-light-on-primary';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${toneClasses}`}
      >
        <span className="font-label text-xs uppercase tracking-widest opacity-70 mb-2">
          Editorial Archive
        </span>
        <span className="font-display text-xl uppercase tracking-wide">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
