import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { ABOUT_MENU_MAIN, ABOUT_MENU_LINKS } from '../data/howItWorksData';
import menuAboutUsImg from '../../../assets/howItWorks/About/menu-about-us.webp';
import styles from './AboutMenu.module.sass';

const AboutMenu = ({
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
      if (!e.target.closest('[data-about-menu]')) {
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

  const MainIcon = ABOUT_MENU_MAIN.Icon;

  return (
    <div
      className={styles.navDropdownWrap}
      data-about-menu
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
        About
      </button>

      {isOpen && (
        <div className={styles.aboutMenuPanel}>
          <div className={styles.menuColLeft}>
            <a
              href="#faq"
              onClick={() => handlePick(ABOUT_MENU_MAIN.title)}
              className={styles.mainItem}
            >
              <div className={styles.mainIconBox}>
                {menuAboutUsImg ? (
                  <img
                    src={menuAboutUsImg}
                    alt={ABOUT_MENU_MAIN.title}
                    width={54}
                    height={54}
                    className={styles.mainImg}
                  />
                ) : (
                  MainIcon && <MainIcon size={19} strokeWidth={1.9} />
                )}
              </div>
              <div className={styles.mainBody}>
                <div className={styles.mainTitleRow}>
                  <span>{ABOUT_MENU_MAIN.title}</span>
                  <ChevronRight size={14} className={styles.mainChevron} />
                </div>
                <p className={styles.mainDesc}>{ABOUT_MENU_MAIN.description}</p>
              </div>
            </a>
          </div>

          <div className={styles.menuColRight}>
            {ABOUT_MENU_LINKS.map(({ label, Icon }) => (
              <a
                key={label}
                href="#footer"
                onClick={() => handlePick(label)}
                className={styles.sideLink}
              >
                <Icon size={15} strokeWidth={1.85} className={styles.sideIcon} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutMenu;