import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import {
  PREMIUM_MARKETPLACES,
  TOP_DOMAIN_COLLECTIONS,
  DOMAIN_SERVICES_MENU,
} from '../data/howItWorksData';
import menuDiamondImg from '../../../assets/howItWorks/PremiumDomainsMenu/menu-diamond.webp';
import menuCrownImg from '../../../assets/howItWorks/PremiumDomainsMenu/menu-crown3.webp';
import menuSapphireImg from '../../../assets/howItWorks/PremiumDomainsMenu/menu-sapphire.webp';
import styles from './PremiumDomainsMenu.module.sass';

const MARKETPLACE_IMAGES = {
  'Premium Domain Marketplace': menuDiamondImg,
  'Ultra Premium Marketplace': menuCrownImg,
  'Sapphire Marketplace': menuSapphireImg,
};

const PremiumDomainsMenu = ({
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
      if (!e.target.closest('[data-premium-menu]')) {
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

  const handlePick = (e, value) => {
    e.preventDefault();
    clearCloseTimer();
    if (onSelectTopic) {
      onSelectTopic(value);
    }
    onClose();
  };

  return (
    <div
      className={styles.navDropdownWrap}
      data-premium-menu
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
        Premium Domains
      </button>

      {isOpen && (
        <div className={styles.megaMenuPanel}>
          <div className={styles.megaColLeft}>
            {PREMIUM_MARKETPLACES.map(({ title, description, Icon }, idx) => {
              const imgSrc =
                MARKETPLACE_IMAGES[title] ||
                [menuDiamondImg, menuCrownImg, menuSapphireImg][idx];

              return (
                <a
                  key={title}
                  href="#search-domains"
                  onClick={(e) => handlePick(e, title)}
                  className={styles.marketplaceItem}
                >
                  <div className={styles.marketplaceIconBox}>
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={title}
                        width={54}
                        height={54}
                        className={styles.marketplaceImg}
                      />
                    ) : (
                      Icon && <Icon size={22} strokeWidth={1.9} />
                    )}
                  </div>
                  <div className={styles.marketplaceBody}>
                    <div className={styles.marketplaceTitleRow}>
                      <span className={styles.marketplaceTitleText}>
                        {title}
                      </span>
                      <ChevronRight
                        size={14}
                        className={styles.marketplaceChevron}
                      />
                    </div>
                    <p className={styles.marketplaceDesc}>{description}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className={styles.megaColMiddle}>
            <div className={styles.megaColHeading}>Top Domain Collections</div>
            <ul className={styles.megaList}>
              {TOP_DOMAIN_COLLECTIONS.map(({ label, badge, Icon }) => (
                <li key={label}>
                  <a
                    href="#search-domains"
                    onClick={(e) => handlePick(e, label)}
                    className={styles.megaListLink}
                  >
                    <Icon size={15} className={styles.megaListIcon} />
                    <span>{label}</span>
                    {badge && <span className={styles.megaBadge}>{badge}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.megaColRight}>
            <div className={styles.megaColHeading}>Domain Services</div>
            <ul className={styles.megaList}>
              {DOMAIN_SERVICES_MENU.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#search-domains"
                    onClick={(e) => handlePick(e, label)}
                    className={styles.megaListLink}
                  >
                    <Icon size={15} className={styles.megaListIcon} />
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

export default PremiumDomainsMenu;