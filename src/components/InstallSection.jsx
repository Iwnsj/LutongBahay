import { motion } from 'framer-motion';
import { Download, HardDrive, ShieldAlert, Smartphone } from 'lucide-react';
import PalayokIcon from './PalayokIcon';
import {
  EASE_OUT_EDITORIAL,
  RevealOnScroll,
  ScaleReveal,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import { APK_DOWNLOAD_URL, APK_FILENAME, APK_SIZE_LABEL, APP_VERSION } from '../config';

const INSTALL_STEPS = [
  {
    number: '1',
    title: 'Tap Download APK',
    description: `Saves the ${APK_FILENAME} installer (${APK_SIZE_LABEL}) straight to your Android phone's Downloads folder.`,
  },
  {
    number: '2',
    title: 'Allow "Install unknown apps"',
    description:
      'Open the downloaded APK file and allow your browser or file manager to install apps when Android prompts you.',
  },
  {
    number: '3',
    title: 'Confirm & Start Cooking',
    description:
      'If Google Play Protect asks to scan or confirm (normal for direct APKs outside the Play Store), confirm to finish installing and open Lutong Bahay offline.',
  },
];

export default function InstallSection() {
  return (
    <section id="install" className="section install-section">
      <div className="container">
        <ScaleReveal>
          <div className="download-banner">
            {/* Subtle slow-drifting warm ambient radial glows */}
            <div className="ambient-blob ambient-blob-warm" aria-hidden="true" />
            <div className="ambient-blob ambient-blob-clay" aria-hidden="true" />

            <div className="download-banner-info">
              <PalayokIcon size={64} animated />
              <div>
                <h2>Ready to Bring Lutong Bahay to Your Phone?</h2>
                <p>
                  Download the standalone Android installer directly—no account sign-up, no
                  subscriptions, and completely usable offline after installation.
                </p>
                <div className="download-meta-pills">
                  <span className="download-meta-pill">
                    <Smartphone size={14} aria-hidden="true" />
                    Android Only
                  </span>
                  <span className="download-meta-pill">
                    <HardDrive size={14} aria-hidden="true" />
                    {APP_VERSION} • {APK_SIZE_LABEL}
                  </span>
                  <span className="download-meta-pill">
                    <ShieldAlert size={14} aria-hidden="true" />
                    Direct APK • Not yet on Google Play
                  </span>
                </div>
              </div>
            </div>

            <div className="download-banner-cta">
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
                  <span>Download Lutong Bahay APK</span>
                  <span className="btn-download-sub">
                    {APK_FILENAME} • {APK_SIZE_LABEL}
                  </span>
                </span>
              </motion.a>
              <p className="download-disclaimer">
                Android only • Direct APK download • Not yet on Google Play
              </p>
            </div>
          </div>
        </ScaleReveal>

        <RevealOnScroll className="section-header" style={{ marginBottom: '22px' }}>
          <span className="section-eyebrow">Quick Sideload Guide</span>
          <h3
            style={{
              fontSize: 'clamp(1.35rem, 2.4vw, 1.75rem)',
              fontWeight: 800,
              marginBottom: '6px',
            }}
          >
            How to Install on Android in 3 Easy Steps
          </h3>
        </RevealOnScroll>

        <StaggerGroup className="install-steps-grid" stagger={0.1}>
          {INSTALL_STEPS.map((step) => (
            <StaggerItem key={step.number} as="article" className="install-step-card">
              <div className="install-step-num" aria-hidden="true">
                {step.number}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
