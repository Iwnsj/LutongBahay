import PhoneFrame from './PhoneFrame';
import {
  RevealOnScroll,
  ScaleReveal,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import { GALLERY_ITEMS, PERSONALIZATION_FEATURES, SCREENSHOTS } from '../data/appData';

export default function GallerySection({ onOpenScreenshot }) {
  return (
    <section id="preview" className="section">
      <div className="container">
        <RevealOnScroll className="section-header centered">
          <span className="section-eyebrow">App Preview &amp; Personalization</span>
          <h2 className="section-title">Tailored to Your Kitchen, Clear on Every Screen</h2>
          <p className="section-subtitle">
            Customize your cooking experience in Settings—then tap any real app screenshot below to
            inspect it up close.
          </p>
        </RevealOnScroll>

        {/* Settings & Personalization Spotlight (1250.jpg) */}
        <ScaleReveal tall>
          <div className="personalization-card">
            <div>
              <span className="section-eyebrow">Kusina Settings</span>
              <h3
                style={{
                  fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)',
                  fontWeight: 800,
                  marginBottom: '10px',
                }}
              >
                Comfortable Cooking Controls Built Right In
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>
                Whether you&rsquo;re prepping merienda at noon or simmering adobo at night, Lutong
                Bahay keeps controls simple and distraction-free.
              </p>

              <StaggerGroup className="personalization-list" stagger={0.07}>
                {PERSONALIZATION_FEATURES.map((feat) => (
                  <StaggerItem key={feat.title} className="personalization-item">
                    <h4>{feat.title}</h4>
                    <p>{feat.description}</p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <div className="personalization-phone-col">
              <div className="personalization-phone-wrap">
                <PhoneFrame screenshot={SCREENSHOTS.settings} onOpen={onOpenScreenshot} />
              </div>
            </div>
          </div>
        </ScaleReveal>

        {/* Full Screenshot Gallery */}
        <StaggerGroup
          className="gallery-grid"
          stagger={0.075}
          aria-label="Lutong Bahay app screenshots gallery"
        >
          {GALLERY_ITEMS.map((item) => (
            <StaggerItem key={item.id} as="article" className="gallery-card">
              <button
                type="button"
                className="gallery-thumb-btn"
                onClick={() => onOpenScreenshot(item)}
                aria-label={`Open full screenshot of ${item.title}`}
              >
                <div className="gallery-thumb-frame">
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                </div>
              </button>

              <div className="gallery-card-meta">
                <div className="gallery-card-top">
                  <h3 className="gallery-card-title">{item.title}</h3>
                  <span className="gallery-tag">{item.tag}</span>
                </div>
                <p className="gallery-card-caption">{item.caption}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
