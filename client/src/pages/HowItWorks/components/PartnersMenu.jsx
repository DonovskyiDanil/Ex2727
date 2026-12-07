import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { PARTNERS_MENU_ITEMS } from '../data/howItWorksData';
import menuAtomConnectImg from '../../../assets/howItWorks/Partners/menu-atom-connect.webp';
import menuMcpServerImg from '../../../assets/howItWorks/Partners/menu-mcp-server.webp';
import menuWhiteLabelImg from '../../../assets/howItWorks/Partners/menu-white-label.webp';
import menuDistributionApiImg from '../../../assets/howItWorks/Partners/menu-distribution-api.webp';
import styles from './PartnersMenu.module.sass';

const PARTNER_IMAGES_BY_TITLE = {
  'Partner With Atom': menuAtomConnectImg,
  'MCP Server': menuMcpServerImg,
  'White Label Marketplace': menuWhiteLabelImg,
  'Partnership APIs': menuDistributionApiImg,
};

const PartnersMenu = ({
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
      if (!e.target.closest('[data-partners-menu]')) {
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

  const leftItems = PARTNERS_MENU_ITEMS.filter(
    (item) => item.column === 'left'
  );
  const rightItems = PARTNERS_MENU_ITEMS.filter(
    (item) => item.column === 'right'
  );

  const renderCard = ({ title, description, Icon }, idx) => {
    const fallbackList = [
      menuAtomConnectImg,
      menuMcpServerImg,
      menuWhiteLabelImg,
      menuDistributionApiImg,
    ];
    const imgSrc = PARTNER_IMAGES_BY_TITLE[title] || fallbackList[idx];

    return (
      <a
        key={title}
        href="#footer"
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
            <ChevronRight size={14} className={styles.featureChevron} />
          </div>
          <p className={styles.featureDesc}>{description}</p>
        </div>
      </a>
    );
  };

  return (
    <div
      className={styles.navDropdownWrap}
      data-partners-menu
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
        Partners
      </button>

      {isOpen && (
        <div className={styles.partnersMenuPanel}>
          <div className={styles.menuColLeft}>{leftItems.map(renderCard)}</div>
          <div className={styles.menuColRight}>{rightItems.map(renderCard)}</div>
        </div>
      )}
    </div>
  );
};

export default PartnersMenu;