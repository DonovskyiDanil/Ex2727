import React, { useEffect, useRef } from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import {
  REGISTER_DOMAIN_ITEMS,
  POPULAR_DOMAIN_EXTENSIONS,
  EXPLORE_MORE_REGISTER,
} from '../data/howItWorksData';
import menuGlobeImg from '../../../assets/howItWorks/RegisterDomainsMenu/menu-globe.webp';
import menuGeneratorImg from '../../../assets/howItWorks/RegisterDomainsMenu/menu-generator2.webp';
import menuTransferImg from '../../../assets/howItWorks/RegisterDomainsMenu/menu-transfer.webp';
import styles from './RegisterDomainsMenu.module.sass';

const REGISTER_FEATURE_IMAGES = {
  'Register a Domain': menuGlobeImg,
  'Domain Name Generator': menuGeneratorImg,
  'Transfer a Domain': menuTransferImg,
};

const RegisterDomainsMenu = ({
  isOpen,
  onOpen,
  onToggle,
  onClose,
  onSelectTopic,
}) => {
  const closeTimeoutRef = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    onOpen();
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      onClose();
    }, 120);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const handleClickOutside = (e) => {
      if (!e.target.closest('[data-register-menu]')) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handlePick = (value) => {
    clearCloseTimer();
    onSelectTopic(value);
    onClose();
  };

  return (
    <div
      className={styles.navDropdownWrap}
      data-register-menu
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className={`${styles.navLink} ${styles.navTriggerBtn} ${
          isOpen ? styles.navLinkActive : ''
        }`}
      >
        Register Domains
      </button>

      {isOpen && (
        <div className={styles.registerMenuPanel}>
          <div className={styles.menuColLeft}>
            {REGISTER_DOMAIN_ITEMS.map(({ title, description, Icon }, idx) => {
              const imgSrc =
                REGISTER_FEATURE_IMAGES[title] ||
                [menuGlobeImg, menuGeneratorImg, menuTransferImg][idx];

              return (
                <a
                  key={title}
                  href="#search-domains"
                  onClick={() => handlePick(title)}
                  className={styles.featureItem}
                >
                  <div className={styles.featureIconBox}>
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={title}
                        width={54}
                        height={54}
                        className={styles.featureImg}
                      />
                    ) : (
                      Icon && <Icon size={19} strokeWidth={1.9} />
                    )}
                  </div>
                  <div className={styles.featureBody}>
                    <div className={styles.featureTitleRow}>
                      <span>{title}</span>
                      <ChevronRight
                        size={14}
                        className={styles.featureChevron}
                      />
                    </div>
                    <p className={styles.featureDesc}>{description}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className={styles.menuColRight}>
            <div className={styles.extBlock}>
              <div className={styles.colHeading}>Popular Domain Extensions</div>
              <div className={styles.extGrid}>
                {POPULAR_DOMAIN_EXTENSIONS.map((ext) => (
                  <a
                    key={ext}
                    href="#search-domains"
                    onClick={() => handlePick(ext)}
                    className={styles.extPill}
                  >
                    {ext}
                  </a>
                ))}
              </div>
              <a
                href="#search-domains"
                onClick={() => handlePick('All Extensions')}
                className={styles.viewAllLink}
              >
                <span>View all extensions</span>
                <ArrowRight size={13} />
              </a>
            </div>

            <div className={styles.exploreBlock}>
              <div className={styles.colHeading}>Explore More</div>
              <ul className={styles.exploreList}>
                {EXPLORE_MORE_REGISTER.map(({ label, badge, Icon }) => (
                  <li key={label}>
                    <a
                      href="#search-domains"
                      onClick={() => handlePick(label)}
                      className={styles.exploreLink}
                    >
                      <Icon size={15} className={styles.exploreIcon} />
                      <span>{label}</span>
                      {badge && <span className={styles.newBadge}>{badge}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegisterDomainsMenu;