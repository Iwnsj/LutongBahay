import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import PalayokIcon from './PalayokIcon';
import { EASE_OUT_EDITORIAL } from './MotionPrimitives';
import { APK_DOWNLOAD_URL, APK_FILENAME } from '../config';

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Preview', href: '#preview' },
  { label: 'Install', href: '#install' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 40;
    if (next !== isScrolled) setIsScrolled(next);
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="brand-link" onClick={closeMenu}>
          <PalayokIcon size={38} animated />
          <span className="brand-wordmark">
            <span>Lutong Bahay</span>
            <span className="brand-sub">Offline Filipino Kusina</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to warm light mode'
                : 'Switch to warm dark mode for evening cooking'
            }
            title={
              theme === 'dark'
                ? 'Warm Light Mode'
                : 'Warm Dark Mode — comfortable for evening cooking'
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="theme-icon-slot"
                initial={{ opacity: 0, rotate: -70, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 70, scale: 0.6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EDITORIAL }}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <motion.a
            href={APK_DOWNLOAD_URL}
            download={APK_FILENAME}
            className="btn btn-primary btn-compact nav-download-desktop"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EDITORIAL }}
          >
            <span className="btn-download-icon" aria-hidden="true">
              <Download size={16} />
            </span>
            <span>Download APK</span>
          </motion.a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                className="theme-icon-slot"
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Terracotta scroll progress bar */}
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EDITORIAL }}
          >
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={APK_DOWNLOAD_URL}
              download={APK_FILENAME}
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={closeMenu}
            >
              <span className="btn-download-icon" aria-hidden="true">
                <Download size={18} />
              </span>
              <span>Download APK ({APK_FILENAME})</span>
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
