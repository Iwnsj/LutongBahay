import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const isOpen = currentIndex !== null && Boolean(items[currentIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const backgroundNodes = Array.from(
      document.querySelectorAll('.skip-link, main, footer')
    );
    const previousInert = backgroundNodes.map((node) => ({
      node,
      inert: Boolean(node.inert),
      ariaHidden: node.getAttribute('aria-hidden'),
    }));

    for (const node of backgroundNodes) {
      node.inert = true;
      node.setAttribute('aria-hidden', 'true');
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((currentIndex - 1 + items.length) % items.length);
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      for (const { node, inert, ariaHidden } of previousInert) {
        node.inert = inert;
        if (ariaHidden === null) {
          node.removeAttribute('aria-hidden');
        } else {
          node.setAttribute('aria-hidden', ariaHidden);
        }
      }
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const activeItem = items[currentIndex];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox-dialog" ref={dialogRef}>
        <div className="lightbox-topbar">
          <div className="lightbox-title-group">
            <h3 id="lightbox-title">{activeItem.title}</h3>
            <span className="lightbox-counter">
              {currentIndex + 1} / {items.length}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-icon-btn"
            onClick={onClose}
            aria-label="Close screenshot preview"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-icon-btn"
            onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="lightbox-img-stage">
            <picture>
              {activeItem.fullSrc ? (
                <source type="image/webp" srcSet={activeItem.fullSrc} />
              ) : null}
              <img
                src={activeItem.fallbackSrc || activeItem.src}
                alt={activeItem.alt}
                width="1220"
                height="2712"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>

          <button
            type="button"
            className="lightbox-icon-btn"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="Next screenshot"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="lightbox-caption">{activeItem.caption}</p>
      </div>
    </div>
  );
}
