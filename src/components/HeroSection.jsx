import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Database, Download, ShieldCheck, Smartphone, WifiOff } from 'lucide-react';
import PhoneFrame from './PhoneFrame';
import {
  EASE_OUT_EDITORIAL,
  heroItem,
  heroStaggerContainer,
} from './MotionPrimitives';
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_SIZE_LABEL, APP_VERSION } from '../config';
import { SCREENSHOTS } from '../data/appData';

export default function HeroSection({ onOpenScreenshot }) {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle dual-plane parallax for the front & back phones as the user scrolls down
  const frontPhoneY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const backPhoneY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const backPhoneRotate = useTransform(scrollYProgress, [0, 1], [4, 7.5]);

  return (
    <section id="top" ref={heroRef} className="hero">
      <div className="container hero-grid">
        {/* Immediate mount staggered entrance — does not wait for scroll */}
        <motion.div
          className="hero-content"
          variants={heroStaggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={heroItem}>
            <div className="hero-badge">
              <Smartphone size={15} aria-hidden="true" />
              <span>100% Offline • Android App • {APP_VERSION}</span>
            </div>
          </motion.div>

          <motion.p variants={heroItem} className="hero-greeting">
            Mabuhay, Kusinero!
          </motion.p>

          <motion.div variants={heroItem}>
            <h1 className="hero-title">Lutong Bahay</h1>
            <p className="hero-tagline">Your Offline Filipino Kusina</p>
          </motion.div>

          <motion.p variants={heroItem} className="hero-description">
            Organize treasured Filipino dishes offline, save reference photos right on your device,
            roll random meal ideas with <strong>Anong Ulam?</strong>, and sync unchecked
            ingredients straight to your <strong>Palengke List</strong>.
          </motion.p>

          <motion.div variants={heroItem} className="hero-cta-row">
            <motion.a
              href={APK_DOWNLOAD_URL}
              download={APK_FILENAME}
              className="btn btn-primary"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EDITORIAL }}
            >
              <span className="btn-download-icon" aria-hidden="true">
                <Download size={20} />
              </span>
              <span className="btn-download-stack">
                <span>Download APK</span>
                <span className="btn-download-sub">
                  {APK_FILENAME} • {APK_SIZE_LABEL}
                </span>
              </span>
            </motion.a>

            <motion.a
              href="#how-it-works"
              className="btn btn-secondary"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EDITORIAL }}
            >
              <span>See How It Works</span>
              <span className="btn-arrow-icon btn-arrow-down" aria-hidden="true">
                <ArrowDown size={17} />
              </span>
            </motion.a>
          </motion.div>

          <motion.div variants={heroItem} className="hero-trust-chips" aria-label="App highlights">
            <span className="trust-chip">
              <WifiOff size={15} aria-hidden="true" />
              No Internet Required
            </span>
            <span className="trust-chip">
              <Database size={15} aria-hidden="true" />
              Local SQLite Storage
            </span>
            <span className="trust-chip">
              <ShieldCheck size={15} aria-hidden="true" />
              Free • No Ads
            </span>
          </motion.div>
        </motion.div>

        {/* Layered phone showcase with smooth mount entrance + scroll parallax */}
        <div className="hero-showcase">
          <motion.div
            className="hero-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.1, ease: EASE_OUT_EDITORIAL }}
          >
            <div className="ambient-blob ambient-blob-warm" />
            <div className="ambient-blob ambient-blob-clay" />
          </motion.div>

          <div className="hero-phones">
            <motion.div
              className="hero-phone-front"
              style={{ y: frontPhoneY }}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE_OUT_EDITORIAL }}
            >
              <PhoneFrame
                screenshot={SCREENSHOTS.welcome}
                onOpen={onOpenScreenshot}
                priority
              />
            </motion.div>

            <motion.div
              className="hero-phone-back"
              style={{ y: backPhoneY, rotate: backPhoneRotate }}
              initial={{ opacity: 0, y: 54, scale: 0.95 }}
              animate={{ opacity: 0.96, y: 0, scale: 1 }}
              transition={{ duration: 0.82, delay: 0.3, ease: EASE_OUT_EDITORIAL }}
            >
              <PhoneFrame
                screenshot={SCREENSHOTS.inventory}
                onOpen={onOpenScreenshot}
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
