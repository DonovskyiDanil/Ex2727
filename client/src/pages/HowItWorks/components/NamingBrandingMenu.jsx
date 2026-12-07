import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import nameCompanyImg from '../../../assets/howItWorks/NamingBranding/menu-name-company.webp';
import namingAgencyImg from '../../../assets/howItWorks/NamingBranding/menu-naming-agency.webp';
import humanNamingImg from '../../../assets/howItWorks/NamingBranding/menu-human-naming-contest2.webp';
import {
  NAMING_BRANDING_ITEMS,
  NAMING_FREE_TOOLS,
} from '../data/howItWorksData';
import styles from './NamingBrandingMenu.module.sass';

const MENU_IMAGES_BY_TITLE = {
  'Name Your Company': nameCompanyImg,
  'Hire Our Naming Agency': namingAgencyImg,
  'Human Naming Contests': humanNamingImg,
};

const MENU_IMAGES_FALLBACK = [
  nameCompanyImg,
  namingAgencyImg,
  humanNamingImg,
];

const NamingBrandingMenu = ({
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
      if (!e.target.closest('[data-naming-menu]')) {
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
      data-naming-menu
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
        Naming & Branding
      </button>

      {isOpen && (
        <div className={styles.namingMenuPanel}>
          <div className={styles.menuColLeft}>
            {NAMING_BRANDING_ITEMS.map(({ title, description }, index) => {
              const imgSrc = MENU_IMAGES_BY_TITLE[title] || MENU_IMAGES_FALLBACK[index];

              return (
                <a
                  key={title}
                  href="#services"
                  onClick={() => handlePick(title)}
                  className={styles.featureItem}
                >
                  <div className={styles.featureIconBox}>
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={title}
                        className={styles.featureThumb}
                      />
                    )}
                  </div>
                  <div className={styles.featureBody}>
                    <div className={styles.featureTitleRow}>
                      <span>{title}</span>
                      <ChevronRight size={14} className={styles.featureChevron} />
                    </div>
                    <p className={styles.featureDesc}>{description}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className={styles.menuColRight}>
            <div className={styles.colHeading}>Free Tools</div>
            <ul className={styles.toolsList}>
              {NAMING_FREE_TOOLS.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#services"
                    onClick={() => handlePick(label)}
                    className={styles.toolLink}
                  >
                    <Icon size={15} className={styles.toolIcon} />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default NamingBrandingMenu;