import React from 'react';
import { ChevronUp } from 'lucide-react';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';
import { FOOTER_COLUMNS } from '../data/howItWorksData';
import styles from './SiteFooter.module.sass';

const SOCIAL_LINKS = [
  { label: 'Facebook', Icon: FaFacebookF },
  { label: 'X', Icon: FaXTwitter },
  { label: 'Instagram', Icon: FaInstagram },
  { label: 'LinkedIn', Icon: FaLinkedinIn },
  { label: 'YouTube', Icon: FaYoutube },
];

const SiteFooter = () => {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerColumns}>
          {FOOTER_COLUMNS.map((column, index) => (
            <div className={styles.footerColumn} key={`footer-column-${index}`}>
              {column.map((group) => (
                <div className={styles.footerGroup} key={group.heading}>
                  <h2 className={styles.footerHeading}>{group.heading}</h2>
                  <nav className={styles.footerMenu} aria-label={group.heading}>
                    {group.links.map((label) => (
                      <a key={label} href="#footer">
                        {label}
                      </a>
                    ))}
                  </nav>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.legalItems}>
            <span>Copyright © 2026 Atom.com</span>
            <span>Consent Preferences</span>
            <span className={styles.currency}>
              $ USD <ChevronUp size={10} aria-hidden="true" />
            </span>
          </div>

          <div
            className={styles.ratings}
            role="img"
            aria-label="Trustpilot: Excellent, 4.7 out of 5 based on 1251 ratings"
          >
            <div className={styles.trustpilot}>
              <span>Excellent</span>
              <span className={styles.trustpilotStars} aria-hidden="true">
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    className={`${styles.trustpilotStar} ${
                      index === 4 ? styles.trustpilotStarPartial : ''
                    }`}
                    key={index}
                  >
                    ★
                  </span>
                ))}
              </span>
              <span className={styles.trustpilotName}>Trustpilot</span>
            </div>
            <div className={styles.ratingScore}>
              <span className={styles.ratingNumber}>4.7 / 5</span>
              <span className={styles.ratingSource}>based on 1251 ratings</span>
            </div>
          </div>

          <nav className={styles.socialLinks} aria-label="Social media">
            {SOCIAL_LINKS.map(({ label, Icon }) => (
              <a key={label} href="#footer" aria-label={label}>
                <Icon size={24} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;