import { ImageBroken } from '@phosphor-icons/react';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { images, type ImageId } from '../data/images.gen';
import { cx } from '../lib/cx';
import styles from './Photo.module.css';

interface PhotoProps {
  id: ImageId;
  /** How wide the image is displayed, for srcset selection. */
  sizes: string;
  /** Frame shape as width / height. Defaults to the picture's own. */
  ratio?: number;
  priority?: boolean;
  /** Pass an empty string when the picture only decorates adjacent text. */
  alt?: string;
  className?: string;
  style?: CSSProperties;
}

/** Fixed-ratio picture with a blurred placeholder, so nothing shifts while loading. */
export function Photo({ id, sizes, ratio, priority, alt, className, style }: PhotoProps) {
  const asset = images[id];
  const ref = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<{ id: ImageId; value: 'loaded' | 'failed' }>();
  const state = status?.id === id ? status.value : 'loading';
  const label = alt ?? asset.alt;

  useLayoutEffect(() => {
    // A cached image can finish before React attaches the load handler.
    if (ref.current?.complete && ref.current.naturalWidth > 0) setStatus({ id, value: 'loaded' });
  }, [id]);

  return (
    <span
      className={cx(styles.frame, className)}
      data-state={state}
      style={{
        aspectRatio: String(ratio ?? asset.width / asset.height),
        backgroundImage: state === 'failed' ? undefined : `url(${asset.placeholder})`,
        ...style,
      }}
    >
      {state === 'failed' ? (
        <span className={styles.fallback} role={label ? 'img' : undefined} aria-label={label || undefined}>
          <ImageBroken size={24} aria-hidden />
        </span>
      ) : (
        <img
          key={id}
          ref={ref}
          src={asset.src}
          srcSet={asset.srcSet}
          sizes={sizes}
          width={asset.width}
          height={asset.height}
          alt={label}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          style={{ objectPosition: asset.focus }}
          onLoad={() => setStatus({ id, value: 'loaded' })}
          onError={() => setStatus({ id, value: 'failed' })}
        />
      )}
    </span>
  );
}
