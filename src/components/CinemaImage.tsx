import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface CinemaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  monochrome?: boolean;
}

export function CinemaImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'ذكرى حلوة لمنورتي',
  monochrome = false
}: CinemaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#12151E] text-[#9EB0AA] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-7 h-7 text-[#4EE6B0] mb-3" strokeWidth={1.5} />
        <span className="font-editorial text-lg text-[#F2F6F4]">{fallbackTitle}</span>
        <span className="font-timecode text-xs text-[#E7DF86] mt-1">12 · 12</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${monochrome ? 'grayscale contrast-[1.06]' : ''} ${className}`}
    />
  );
}
