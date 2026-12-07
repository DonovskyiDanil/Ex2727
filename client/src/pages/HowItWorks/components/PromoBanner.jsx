import React, { useEffect, useState } from 'react';
import styles from './PromoBanner.module.sass';

const INITIAL_SECONDS = 1 * 86400 + 4 * 3600 + 40 * 60;

const formatUnit = (value) => String(value).padStart(2, '0');

const PromoBanner = () => {
  const [remainingSeconds, setRemainingSeconds] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);

  return (
    <div className={styles.promoBar}>
      <div className={styles.promoInner}>
        <p className={styles.promoMessage}>
          <span className={styles.promoTitle}>Black Friday Sale!</span>
          <span className={styles.promoSub}>25% Off The Best Domains on The Web</span>
        </p>

        <div className={styles.promoRight}>
          <span className={styles.countdownLabel}>Hurry! Sale Ends In:</span>

          <div className={styles.countdownBoxes} aria-label="Sale countdown">
            <div className={styles.timeUnit}>
              <span className={styles.timeBox}>{formatUnit(days)}</span>
              <span className={styles.timeLabel}>DAYS</span>
            </div>
            <div className={styles.timeUnit}>
              <span className={styles.timeBox}>{formatUnit(hours)}</span>
              <span className={styles.timeLabel}>HOURS</span>
            </div>
            <div className={styles.timeUnit}>
              <span className={styles.timeBox}>{formatUnit(minutes)}</span>
              <span className={styles.timeLabel}>MINUTES</span>
            </div>
          </div>

          <a href="#search-domains" className={styles.promoBtn}>
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;