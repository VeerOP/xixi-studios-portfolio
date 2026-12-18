import React from 'react';
import { MEDIA_IMAGES } from '../data/mediaManifest';
import { assetSrcSet, assetUrl } from '../utils/assetUrl';

interface ResponsiveImageProps {
  id: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  fit?: 'cover' | 'contain';
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  id,
  alt,
  sizes = '(max-width: 768px) 92vw, 45vw',
  priority = false,
  className,
  style,
  fit = 'cover',
}) => {
  const asset = MEDIA_IMAGES[id];
  if (!asset) return null;

  return (
    <picture className={className} style={{ display: 'block', width: '100%', height: '100%' }}>
      <source type="image/avif" srcSet={assetSrcSet(asset.avifSrcSet)} sizes={sizes} />
      <source type="image/webp" srcSet={assetSrcSet(asset.webpSrcSet)} sizes={sizes} />
      <img
        src={assetUrl(asset.fallback)}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fit,
          display: 'block',
          ...style,
        }}
      />
    </picture>
  );
};
