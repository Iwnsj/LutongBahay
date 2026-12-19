import { Maximize2 } from 'lucide-react';

export default function PhoneFrame({ screenshot, onOpen, className = '', priority = false }) {
  return (
    <div className={`phone-frame ${onOpen ? 'clickable' : ''} ${className}`.trim()}>
      <button
        type="button"
        className="phone-screen-btn"
        onClick={() => onOpen?.(screenshot)}
        aria-label={`Inspect ${screenshot.title} screenshot in full size`}
      >
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          className="phone-screen-img"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
        {onOpen ? (
          <span className="phone-zoom-pill" aria-hidden="true">
            <Maximize2 size={12} />
            Inspect
          </span>
        ) : null}
      </button>
    </div>
  );
}
