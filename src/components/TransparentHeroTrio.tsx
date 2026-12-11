import { useEffect, useState } from 'react';

interface TransparentHeroTrioProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Removes the uniform green-screen backdrop cleanly on an offscreen canvas
 * with smooth alpha edge feathering and green-spill suppression, producing
 * a true transparent cutout PNG with zero background behind the 3 instructors.
 */
export function TransparentHeroTrio({ src, alt, className = '' }: TransparentHeroTrioProps) {
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          setFailed(true);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const frame = ctx.getImageData(0, 0, w, h);
        const data = frame.data;

        const lowThresh = 18;
        const highThresh = 56;
        const span = highThresh - lowThresh;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxRB = r > b ? r : b;
          const greenExcess = g - maxRB;

          if (greenExcess >= highThresh) {
            data[i + 3] = 0;
          } else if (greenExcess > lowThresh) {
            const t = (greenExcess - lowThresh) / span;
            const smooth = t * t * (3 - 2 * t);
            data[i + 3] = Math.round(255 * (1 - smooth));
            // Suppress green fringe on anti-aliased edges
            data[i + 1] = Math.min(g, maxRB + 4);
          } else if (greenExcess > 6 && g > 110) {
            // Subtle despill on bright white shirt/turban rim highlights
            data[i + 1] = Math.min(g, maxRB + 6);
          }
        }

        ctx.putImageData(frame, 0, 0);
        const url = canvas.toDataURL('image/png');
        if (!cancelled) {
          setCutoutUrl(url);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (failed) {
    return null;
  }

  if (!cutoutUrl) {
    return <div aria-hidden="true" className="w-full aspect-[16/9]" />;
  }

  return (
    <img
      src={cutoutUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}
