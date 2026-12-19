import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EASE_OUT_EDITORIAL, SPRING_GENTLE } from './MotionPrimitives';

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 44 : direction < 0 ? -44 : 0,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.28,
      ease: EASE_OUT_EDITORIAL,
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -44 : direction < 0 ? 44 : 0,
    scale: 0.97,
    transition: {
      duration: 0.22,
      ease: EASE_OUT_EDITORIAL,
    },
  }),
};

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);
  const [direction, setDirection] = useState(0);
  const isOpen = currentIndex !== null && Boolean(items[currentIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    closeBtnRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setDirection(1);
        onNavigate((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        setDirection(-1);
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  const activeItem = isOpen ? items[currentIndex] : null;

  const handlePrev = () => {
    if (!isOpen) return;
    setDirection(-1);
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (!isOpen) return;
    setDirection(1);
    onNavigate((currentIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem ? (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="lightbox-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={SPRING_GENTLE}
          >
            <div className="lightbox-topbar">
              <div className="lightbox-title-group">
                <span className="gallery-tag">{activeItem.tag}</span>
                <h3 id="lightbox-title">{activeItem.title}</h3>
                <span className="lightbox-counter">
                  {currentIndex + 1} / {items.length}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close screenshot preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav-btn"
                onClick={handlePrev}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="lightbox-img-stage">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={activeItem.id}
                    className="lightbox-img-wrap"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                  >
                    <img src={activeItem.src} alt={activeItem.alt} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <button
                type="button"
                className="lightbox-nav-btn"
                onClick={handleNext}
                aria-label="Next screenshot"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`${activeItem.id}-caption`}
                className="lightbox-caption"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {activeItem.caption}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
