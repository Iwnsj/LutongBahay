import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookMarked, Image, Lightbulb, ListChecks, RefreshCw } from 'lucide-react';
import {
  EASE_OUT_EDITORIAL,
  RevealOnScroll,
  ScaleReveal,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import { KUSINA_TIPS } from '../data/appData';

const FEATURE_CARDS = [
  {
    title: 'Offline Recipe Vault',
    description:
      'Store ulam, sabaw, merienda, panghimagas, and pulutan locally with zero internet required.',
    badgeClass: 'blush',
    Icon: BookMarked,
  },
  {
    title: 'Step-by-Step Cooking Guide',
    description:
      'Check off ingredients, set a built-in cooking timer, and tick off steps live as you cook.',
    badgeClass: 'butter',
    Icon: ListChecks,
  },
  {
    title: 'Custom Dish Photos',
    description:
      'Attach your own reference photos saved safely inside app storage for fast offline previews.',
    badgeClass: 'sage',
    Icon: Image,
  },
];

export default function FeaturesSection() {
  const [tipIndex, setTipIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setTipIndex((prev) => (prev + 1) % KUSINA_TIPS.length);
    }, 7500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentTip = KUSINA_TIPS[tipIndex];

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % KUSINA_TIPS.length);
  };

  return (
    <section id="features" className="section features-section">
      <div className="container">
        <RevealOnScroll className="section-header centered">
          <span className="section-eyebrow">Built for Everyday Home Cooking</span>
          <h2 className="section-title">Everything Your Kusina Needs, Always Offline</h2>
          <p className="section-subtitle">
            Designed to feel warm, clear, and dependable right on the kitchen counter—even when
            Wi-Fi drops or mobile data is off.
          </p>
        </RevealOnScroll>

        <StaggerGroup className="features-grid" stagger={0.1}>
          {FEATURE_CARDS.map(({ title, description, badgeClass, Icon }) => (
            <StaggerItem key={title} as="article" className="feature-card">
              <div className={`feature-icon-badge ${badgeClass}`} aria-hidden="true">
                <Icon size={24} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <ScaleReveal delay={0.1}>
          <div
            className="tip-banner"
            role="region"
            aria-label="Filipino Kusina Tip"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="tip-banner-main">
              <div className="tip-icon-wrap" aria-hidden="true">
                <Lightbulb size={20} />
              </div>
              <div className="tip-copy-slot">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tipIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EDITORIAL }}
                  >
                    <div className="tip-label-row">
                      <span className="tip-label">Filipino Kusina Tip</span>
                      <span className="tip-dish-tag">{currentTip.dish}</span>
                      {isPaused ? <span className="tip-paused-tag">• Paused</span> : null}
                    </div>
                    <p className="tip-text">{currentTip.tip}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="tip-controls">
              <div className="tip-dots" role="tablist" aria-label="Choose a cooking tip">
                {KUSINA_TIPS.map((item, idx) => (
                  <button
                    key={item.dish}
                    type="button"
                    role="tab"
                    aria-selected={idx === tipIndex}
                    aria-label={`Show tip for ${item.dish}`}
                    className={`tip-dot ${idx === tipIndex ? 'active' : ''}`}
                    onClick={() => setTipIndex(idx)}
                  />
                ))}
              </div>
              <button type="button" className="tip-next-btn" onClick={handleNextTip}>
                <RefreshCw size={13} aria-hidden="true" />
                Next Tip
              </button>
            </div>
          </div>
        </ScaleReveal>
      </div>
    </section>
  );
}
