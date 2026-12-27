import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function PhoneFrame({ src, alt, className = '', priority = false }: PhoneFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[36px] bg-[#0B0B0C] p-2.5 shadow-[0_24px_60px_-20px_rgba(15,15,15,0.28)] ring-1 ring-black/15 dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.72)] dark:ring-white/15 ${className}`}
    >
      {/* Subtle top speaker notch */}
      <div
        className="pointer-events-none absolute top-3.5 left-1/2 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/10"
        aria-hidden="true"
      />
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[26px] bg-black">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#171717] to-[#050505] px-6 text-center text-white/80">
            <Smartphone className="h-8 w-8 text-white/50" />
            <span className="font-display text-sm font-semibold">ES27. Preview</span>
          </div>
        )}
      </div>
    </div>
  );
}
