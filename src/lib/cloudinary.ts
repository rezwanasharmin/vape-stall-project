// Cloudinary Utility for Vapstall Storefront
// Ensures responsive image sizing, f_auto, q_auto without using Next.js server-side image optimizer.

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'xobokdgm';

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  quality?: 'auto' | number;
  format?: 'auto' | 'webp' | 'avif' | 'png' | 'jpg';
  crop?: string;
}

/**
 * Returns an optimized Cloudinary delivery URL or cleanly handles local paths.
 */
export function getOptimizedImageUrl(
  src: string,
  options: CloudinaryTransformOptions = {}
): string {
  if (!src) return '/images/placeholder.png';

  const {
    width,
    height,
    quality = 'auto',
    format = 'auto',
    crop = 'limit',
  } = options;

  // Build transformation params
  const transforms: string[] = [`f_${format}`, `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  if (width || height) transforms.push(`c_${crop}`);

  const transformString = transforms.join(',');

  // If already a full Cloudinary URL
  if (src.includes('res.cloudinary.com')) {
    // Insert transformation right after /upload/
    if (src.includes('/upload/')) {
      return src.replace('/upload/', `/upload/${transformString}/`);
    }
    return src;
  }

  // If a remote URL (fetch delivery via Cloudinary CDN)
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return `https://res.cloudinary.com/${CLOUD_NAME}/image/fetch/${transformString}/${encodeURIComponent(src)}`;
  }

  // Local assets (e.g. /images/products/...)
  return src;
}
