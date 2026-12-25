import { Maximize2 } from 'lucide-react';

export default function PhoneFrame({
  screenshot,
  onOpen,
  className = '',
  priority = false,
  sizes = '(max-width: 860px) 240px, 280px',
}) {
  return (
    <div className={`phone-frame ${onOpen ? 'clickable' : ''} ${className}`.trim()}>
      <button
        type="button"
        className="phone-screen-btn"
        onClick={() => onOpen?.(screenshot)}
        aria-label={`Inspect ${screenshot.title} screenshot in full size`}
      >
        <picture>
          {screenshot.srcSet ? (
            <source type="image/webp" srcSet={screenshot.srcSet} sizes={sizes} />
          ) : null}
          <img
            src={screenshot.fallbackSrc || screenshot.src}
            alt={screenshot.alt}
            className="phone-screen-img"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : undefined}
            width="1220"
            height="2712"
          />
        </picture>
        {onOpen ? (
          <span className="phone-inspect-hint" aria-hidden="true">
            <Maximize2 size={12} />
            Inspect
          </span>
        ) : null}
      </button>
    </div>
  );
}
