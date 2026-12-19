import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import PhoneFrame from './PhoneFrame';
import {
  EASE_OUT_EDITORIAL,
  RevealOnScroll,
  SPRING_TAB,
  ScaleReveal,
} from './MotionPrimitives';
import { WALKTHROUGH_STEPS } from '../data/appData';

export default function WalkthroughSection({ onOpenScreenshot }) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [subScreenIdx, setSubScreenIdx] = useState(0);

  const activeStep = WALKTHROUGH_STEPS[activeStepIdx];
  const currentScreenEntry = activeStep.screens[subScreenIdx] || activeStep.screens[0];

  const handleSelectStep = (idx) => {
    setActiveStepIdx(idx);
    setSubScreenIdx(0);
  };

  const handlePrevStep = () => {
    handleSelectStep((activeStepIdx - 1 + WALKTHROUGH_STEPS.length) % WALKTHROUGH_STEPS.length);
  };

  const handleNextStep = () => {
    handleSelectStep((activeStepIdx + 1) % WALKTHROUGH_STEPS.length);
  };

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <RevealOnScroll className="section-header centered">
          <span className="section-eyebrow">How It Works</span>
          <h2 className="section-title">From Meal Idea to Palengke Run in 4 Simple Steps</h2>
          <p className="section-subtitle">
            Tap through each step to see real screens from Lutong Bahay—from browsing saved
            favorites to ticking off ingredients at the market.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.08}>
          <div className="walkthrough-tabs" role="tablist" aria-label="App workflow steps">
            {WALKTHROUGH_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  id={`tab-${step.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${step.id}`}
                  className={`step-chip ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectStep(idx)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="walkthrough-active-tab"
                      className="step-chip-bg"
                      transition={SPRING_TAB}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="step-chip-content">
                    <span className="step-chip-num">{step.number}</span>
                    <span>{step.chipLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <ScaleReveal delay={0.12} tall>
          <div
            id={`panel-${activeStep.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeStep.id}`}
            className="walkthrough-panel"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                className="walkthrough-copy"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EDITORIAL }}
              >
                <span className="walkthrough-step-badge">Step {activeStep.number} of 04</span>
                <h3>{activeStep.title}</h3>
                <p>{activeStep.summary}</p>

                <ul className="walkthrough-highlights">
                  {activeStep.highlights.map((point) => (
                    <li key={point}>
                      <span className="walkthrough-check" aria-hidden="true">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="walkthrough-nav-row">
                  <motion.button
                    type="button"
                    className="btn btn-secondary btn-compact"
                    onClick={handlePrevStep}
                    whileTap={{ scale: 0.97 }}
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    Previous
                  </motion.button>
                  <motion.button
                    type="button"
                    className="btn btn-primary btn-compact"
                    onClick={handleNextStep}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>Next Step</span>
                    <span className="btn-arrow-icon" aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="walkthrough-visual">
              {activeStep.screens.length > 1 ? (
                <div className="screen-subtoggle" role="group" aria-label="Switch step screenshot">
                  {activeStep.screens.map((entry, idx) => {
                    const isSubActive = idx === subScreenIdx;
                    return (
                      <button
                        key={entry.label}
                        type="button"
                        className={`screen-subtoggle-btn ${isSubActive ? 'active' : ''}`}
                        aria-pressed={isSubActive}
                        onClick={() => setSubScreenIdx(idx)}
                      >
                        {isSubActive ? (
                          <motion.span
                            layoutId={`walkthrough-subtoggle-${activeStep.id}`}
                            className="screen-subtoggle-bg"
                            transition={SPRING_TAB}
                            aria-hidden="true"
                          />
                        ) : null}
                        <span className="screen-subtoggle-label">{entry.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreenEntry.screenshot.id}
                  className="walkthrough-phone-wrap"
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: EASE_OUT_EDITORIAL }}
                >
                  <PhoneFrame
                    screenshot={currentScreenEntry.screenshot}
                    onOpen={onOpenScreenshot}
                  />
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.p
                  key={`${currentScreenEntry.screenshot.id}-caption`}
                  className="walkthrough-caption"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EDITORIAL }}
                >
                  {currentScreenEntry.screenshot.caption}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </ScaleReveal>
      </div>
    </section>
  );
}
