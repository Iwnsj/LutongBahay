import PalayokIcon from './PalayokIcon';
import { RevealOnScroll } from './MotionPrimitives';

export default function Footer() {
  return (
    <footer className="footer">
      <RevealOnScroll className="container" y={18}>
        <div className="footer-top">
          <a href="#top" className="brand-link">
            <PalayokIcon size={36} animated />
            <span className="brand-wordmark">
              <span>Lutong Bahay</span>
              <span className="brand-sub">Your Offline Filipino Kusina</span>
            </span>
          </a>

          <nav aria-label="Footer navigation">
            <ul className="footer-links">
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#how-it-works">How It Works</a>
              </li>
              <li>
                <a href="#anong-ulam">Anong Ulam?</a>
              </li>
              <li>
                <a href="#preview">Preview</a>
              </li>
              <li>
                <a href="#install">Install</a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>Built with Kotlin &amp; native SQLite • 100% Offline</span>
          <span>© 2026 Lutong Bahay</span>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
