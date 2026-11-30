import React, { useState } from 'react';
import { ServiceCategory } from '../../types';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackCategory?: ServiceCategory | 'general';
  containerClassName?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackCategory = 'general',
  className = '',
  containerClassName = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // SVG Fallback jika gambar eksternal gagal dimuat (offline/broken/blocked)
  const renderFallbackIllustration = () => {
    let iconPath = '';
    let categoryTitle = 'DEDI BOR Teknis';

    switch (fallbackCategory) {
      case 'drilling':
        categoryTitle = 'Pengeboran Sumur Bor';
        iconPath = 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6M9 22l3 2 3-2';
        break;
      case 'pump':
        categoryTitle = 'Pompa Air & Submersible';
        iconPath = 'M12 2v10m0 0a4 4 0 1 0 4 4m-4-4a4 4 0 1 1-4 4m4 0v4m-6-4h12';
        break;
      case 'grounding':
        categoryTitle = 'Grounding System & Penangkal Petir';
        iconPath = 'M13 2L3 14h9l-1 8 10-12h-9l1-8z';
        break;
      case 'plumbing':
        categoryTitle = 'Instalasi Jaringan Pipa';
        iconPath = 'M4 7h16M4 17h16M7 4v16M17 4v16';
        break;
      case 'maintenance':
        categoryTitle = 'Perawatan & Flushing Sumur';
        iconPath = 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z';
        break;
      default:
        categoryTitle = 'DEDI BOR Engineering';
        iconPath = 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5';
    }

    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-brand-dark to-brand-navy text-white p-6 select-none ${className}`}>
        <div className="w-14 h-14 rounded-2xl bg-sky-500/20 border border-sky-400/30 text-sky-400 flex items-center justify-center mb-3 shadow-inner">
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={iconPath} />
          </svg>
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-sky-300 text-center">
          {categoryTitle}
        </span>
        <span className="text-[11px] text-slate-400 mt-1 text-center font-medium line-clamp-1">
          {alt}
        </span>
      </div>
    );
  };

  if (hasError || !src) {
    return renderFallbackIllustration();
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${containerClassName}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-sky-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        loading="lazy"
        {...props}
      />
    </div>
  );
};

export default ImageWithFallback;
