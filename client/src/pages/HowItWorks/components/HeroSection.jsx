import React from 'react';
import styles from './HeroSection.module.sass';

const HERO_EMBED_SRC =
  'https://iframe.mediadelivery.net/embed/239474/327efcdd-b1a2-4891-b274-974787ae8362?autoplay=false&loop=false&muted=false&preload=true&responsive=true';

const HeroSection = () => (
  <section id="top" className={styles.heroSection}>
    <div className={styles.container}>
      <div className={styles.heroGrid}>
        <div className={styles.heroLeft}>
          <div className={styles.pillBadge}>
            World's #1 Naming Platform
          </div>
          <h1 className={styles.heroTitle}>
            How Does Atom Work?
          </h1>
          <p className={styles.heroDesc}>
            Atom helps you come up with a great name for your business by
            combining the power of crowdsourcing with sophisticated technology
            and Agency-level validation services.
          </p>
        </div>
        <div className={styles.heroRight}>
          <iframe
            className={styles.videoFrame}
            src={HERO_EMBED_SRC}
            title="How Does Atom Work?"
            loading="lazy"
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;