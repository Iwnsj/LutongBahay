import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock, MapPin, Shuffle, Utensils } from 'lucide-react';
import PalayokIcon from './PalayokIcon';
import {
  EASE_OUT_EDITORIAL,
  RevealOnScroll,
  SPRING_GENTLE,
  SPRING_TAB,
  ScaleReveal,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import { SAMPLE_DISHES } from '../data/appData';

const CATEGORIES = ['All', 'Ulam', 'Sabaw', 'Merienda'];

export default function AnongUlamWidget() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [pickedDish, setPickedDish] = useState(null);
  const [rollCount, setRollCount] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const [reelIndex, setReelIndex] = useState(0);

  const rollIntervalRef = useRef(null);
  const rollTimeoutRef = useRef(null);

  const filteredDishes =
    selectedCategory === 'All'
      ? SAMPLE_DISHES
      : SAMPLE_DISHES.filter((dish) => dish.category === selectedCategory);

  const clearRollTimers = () => {
    if (rollIntervalRef.current) {
      window.clearInterval(rollIntervalRef.current);
      rollIntervalRef.current = null;
    }
    if (rollTimeoutRef.current) {
      window.clearTimeout(rollTimeoutRef.current);
      rollTimeoutRef.current = null;
    }
  };

  useEffect(() => clearRollTimers, []);

  const handleCategorySelect = (category) => {
    clearRollTimers();
    setIsRolling(false);
    setSelectedCategory(category);
    if (pickedDish && category !== 'All' && pickedDish.category !== category) {
      setPickedDish(null);
    }
  };

  const handleRoll = () => {
    if (filteredDishes.length === 0 || isRolling) return;

    clearRollTimers();

    let candidates = filteredDishes;
    if (pickedDish && filteredDishes.length > 1) {
      candidates = filteredDishes.filter((dish) => dish.id !== pickedDish.id);
    }
    const nextDish = candidates[Math.floor(Math.random() * candidates.length)];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setPickedDish(nextDish);
      setRollCount((prev) => prev + 1);
      return;
    }

    // Brief, tactile reel cycle before landing softly on the selected dish
    setIsRolling(true);
    let step = 0;
    const reelPool = filteredDishes.length > 1 ? filteredDishes : SAMPLE_DISHES;
    setReelIndex(step % reelPool.length);

    rollIntervalRef.current = window.setInterval(() => {
      step += 1;
      setReelIndex(step % reelPool.length);
    }, 85);

    rollTimeoutRef.current = window.setTimeout(() => {
      clearRollTimers();
      setIsRolling(false);
      setPickedDish(nextDish);
      setRollCount((prev) => prev + 1);
    }, 360);
  };

  const reelPool = filteredDishes.length > 1 ? filteredDishes : SAMPLE_DISHES;
  const rollingPreviewDish = reelPool[reelIndex % reelPool.length];

  return (
    <section id="anong-ulam" className="section anong-ulam-section" aria-labelledby="anong-ulam-heading">
      <div className="container anong-ulam-grid">
        <div>
          <RevealOnScroll>
            <span className="section-eyebrow">Try It Live</span>
            <h2 id="anong-ulam-heading" className="section-title">
              Indecisive at Dinner? Ask &ldquo;Anong Ulam?&rdquo;
            </h2>
            <p className="section-subtitle">
              Test a mini version of the app&rsquo;s built-in meal randomizer below using the 3
              starter recipes shown in the screenshots. In the Android app, it pulls directly from
              your own offline recipe vault—even with dozens of custom family dishes saved.
            </p>
          </RevealOnScroll>

          <StaggerGroup className="anong-ulam-notes" stagger={0.09}>
            <StaggerItem className="anong-ulam-note-item">
              <span className="category-pill ulam">Ulam</span>
              <span>
                <strong>Chicken Adobo</strong> • 55 min • 4 servings
              </span>
            </StaggerItem>
            <StaggerItem className="anong-ulam-note-item">
              <span className="category-pill sabaw">Sabaw</span>
              <span>
                <strong>Sinigang na Baboy</strong> • Central Luzon • 1 hr 15 min • 6 servings
              </span>
            </StaggerItem>
            <StaggerItem className="anong-ulam-note-item">
              <span className="category-pill merienda">Merienda</span>
              <span>
                <strong>Lumpiang Shanghai</strong> • Manila / Tagalog • 40 min • 6 servings
              </span>
            </StaggerItem>
          </StaggerGroup>
        </div>

        <ScaleReveal delay={0.1}>
          <div className="sheet-widget" aria-live="polite">
            <div className="sheet-handle" aria-hidden="true" />

            <div className="sheet-header">
              <h3>Anong Ulam?</h3>
              <p>Can&apos;t decide what to cook? Filter by category and let your kusina choose!</p>
            </div>

            <div className="sheet-chips" role="group" aria-label="Filter sample dishes by category">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`filter-chip ${isActive ? 'active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => handleCategorySelect(category)}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="anong-ulam-active-chip"
                        className="filter-chip-bg"
                        transition={SPRING_TAB}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="filter-chip-content">
                      {isActive ? (
                        <span className="filter-chip-check" aria-hidden="true">
                          <Check size={11} strokeWidth={3} />
                        </span>
                      ) : null}
                      <span>{category}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="sheet-result-box">
              <AnimatePresence mode="wait">
                {isRolling ? (
                  <motion.div
                    key="rolling"
                    className="sheet-rolling-state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1, rotate: [-1.2, 1.2, -0.8, 0] }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EDITORIAL }}
                  >
                    <PalayokIcon size={72} animated />
                    <span className="sheet-rolling-label">Picking from your kusina...</span>
                    <p className="sheet-rolling-dish">{rollingPreviewDish.name}</p>
                  </motion.div>
                ) : pickedDish ? (
                  <motion.div
                    key={`${pickedDish.id}-${rollCount}`}
                    className="sheet-dish-card"
                    initial={{ opacity: 0, y: 16, scale: 0.94, rotate: -1 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={SPRING_GENTLE}
                  >
                    <div className="sheet-dish-visual">
                      <span className={`category-pill ${pickedDish.category.toLowerCase()}`}>
                        {pickedDish.category}
                      </span>
                      <PalayokIcon size={92} animated />
                    </div>
                    <div className="sheet-dish-info">
                      <h4>{pickedDish.name}</h4>
                      <div className="sheet-dish-meta">
                        {pickedDish.region ? (
                          <span className="meta-region">
                            <MapPin size={14} aria-hidden="true" />
                            {pickedDish.region}
                          </span>
                        ) : null}
                        <span className="meta-time">
                          <Clock size={14} aria-hidden="true" />
                          {pickedDish.time}
                        </span>
                        <span className="meta-servings">
                          <Utensils size={14} aria-hidden="true" />
                          {pickedDish.servings}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="sheet-empty-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Shuffle size={30} className="sheet-empty-icon" aria-hidden="true" />
                    <p>Tap Pick for Me! to roll a random Filipino dish.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="sheet-actions">
              {pickedDish ? (
                <>
                  <motion.a
                    href="#install"
                    className="btn btn-primary"
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Cook This!</span>
                    <span className="btn-arrow-icon" aria-hidden="true">
                      <ArrowRight size={17} />
                    </span>
                  </motion.a>
                  <motion.button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleRoll}
                    disabled={isRolling}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Shuffle
                      size={17}
                      className={isRolling ? 'shuffle-icon-spin' : ''}
                      aria-hidden="true"
                    />
                    <span>{isRolling ? 'Shuffling...' : 'Shuffle Again'}</span>
                  </motion.button>
                </>
              ) : (
                <motion.button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleRoll}
                  disabled={isRolling}
                  whileTap={{ scale: 0.97 }}
                >
                  <Shuffle
                    size={17}
                    className={isRolling ? 'shuffle-icon-spin' : ''}
                    aria-hidden="true"
                  />
                  <span>{isRolling ? 'Picking...' : 'Pick for Me!'}</span>
                </motion.button>
              )}
            </div>

            <p className="sheet-hint">
              Interactive preview using the 3 sample recipes included in the app screenshots.
            </p>
          </div>
        </ScaleReveal>
      </div>
    </section>
  );
}
