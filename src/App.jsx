import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import WalkthroughSection from './components/WalkthroughSection';
import AnongUlamWidget from './components/AnongUlamWidget';
import GallerySection from './components/GallerySection';
import InstallSection from './components/InstallSection';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import { SCREENSHOTS } from './data/appData';

const ALL_SCREENSHOTS = Object.values(SCREENSHOTS);

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('lutong-bahay-theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('lutong-bahay-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#181310' : '#FFFBF7');
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleOpenScreenshot = useCallback((screenshot) => {
    const idx = ALL_SCREENSHOTS.findIndex((item) => item.id === screenshot.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <main>
        <HeroSection onOpenScreenshot={handleOpenScreenshot} />
        <FeaturesSection />
        <WalkthroughSection onOpenScreenshot={handleOpenScreenshot} />
        <AnongUlamWidget />
        <GallerySection onOpenScreenshot={handleOpenScreenshot} />
        <InstallSection />
      </main>
      <Footer />

      <LightboxModal
        items={ALL_SCREENSHOTS}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </MotionConfig>
  );
}
