import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResponsiveImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'KINETIQ Concept Visual',
}: ResponsiveImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = src.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] bg-gradient-to-br from-[#151C25] via-[#0F151D] to-[#090D12] flex flex-col items-center justify-center p-6 text-center border border-white/10"
      >
        <ImageOff className="w-8 h-8 text-[#C2CDD8] mb-3" aria-hidden="true" />
        <p className="text-base font-medium text-[#F5F7FA]">{fallbackTitle}</p>
        <p className="text-[15px] text-[#C2CDD8] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
