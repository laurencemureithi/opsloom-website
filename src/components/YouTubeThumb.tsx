import { useState } from 'react';
import { Play } from 'lucide-react';

interface YouTubeThumbProps {
  videoId: string;
  alt: string;
  className?: string;
}

export default function YouTubeThumb({ videoId, alt, className = '' }: YouTubeThumbProps) {
  const [src, setSrc] = useState(`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`);
  const [failed, setFailed] = useState(false);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // YouTube returns a 120x90 gray placeholder when maxresdefault does not exist
    if (img.naturalWidth <= 120 && src.includes('maxresdefault.jpg')) {
      setSrc(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
    }
  };

  const handleError = () => {
    if (src.includes('maxresdefault.jpg')) {
      setSrc(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F1B33] via-[#132240] to-[#080E1B] text-[#60A5FA] ${className}`}
      >
        <Play size={28} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onLoad={handleLoad}
      onError={handleError}
      className={className}
    />
  );
}
