import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SpecimenImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

export function SpecimenImage({ src, alt, className = '' }: SpecimenImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-400 border border-slate-200 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
        <span className="mt-1.5 text-xs text-slate-500 px-3 text-center truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
