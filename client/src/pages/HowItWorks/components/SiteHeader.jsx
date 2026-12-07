import React, { useCallback, useEffect, useState } from 'react';
import { Headphones, Heart, Menu, Search, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../../../assets/logo.png';
import AboutMenu from './AboutMenu';
import MobileDrawerMenu from './MobileDrawerMenu';
import NamingBrandingMenu from './NamingBrandingMenu';
import PartnersMenu from './PartnersMenu';
import PremiumDomainsMenu from './PremiumDomainsMenu';
import RegisterDomainsMenu from './RegisterDomainsMenu';
import styles from './SiteHeader.module.sass';

const SiteHeader = ({
  headerSearch,
  onHeaderSearchChange,
  onSearchSubmit,
  onOpenChat,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 160);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openMenu = useCallback((menu) => setActiveMenu(menu), []);
  const toggleMenu = useCallback(
    (menu) => setActiveMenu((active) => (active === menu ? null : menu)),
    []
  );
  const closeMenu = useCallback(() => setActiveMenu(null), []);
  const handleSelectTopic = useCallback(
    (topic) => onHeaderSearchChange(topic),
    [onHeaderSearchChange]
  );

  const handleSearchFormSubmit = (event) => {
    event.preventDefault();
    onSearchSubmit(headerSearch);
    document.getElementById('search-domains')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <header className={styles.siteHeader}>
      <div className={styles.headerInner}>
        <a href="#top" className={styles.logoLink} aria-label="OpenBrief home">
          <img
            src={logoImg}
            alt="OpenBrief"
            width={175}
            height={172}
            className={styles.logoImg}
          />
        </a>

        {!isScrolled && (
          <nav className={styles.navList} aria-label="Main navigation">
            <PremiumDomainsMenu
              isOpen={activeMenu === 'premium'}
              onOpen={() => openMenu('premium')}
              onToggle={() => toggleMenu('premium')}
              onClose={closeMenu}
              onSelectTopic={handleSelectTopic}
            />
            <RegisterDomainsMenu
              isOpen={activeMenu === 'register'}
              onOpen={() => openMenu('register')}
              onToggle={() => toggleMenu('register')}
              onClose={closeMenu}
              onSelectTopic={handleSelectTopic}
            />
            <NamingBrandingMenu
              isOpen={activeMenu === 'naming'}
              onOpen={() => openMenu('naming')}
              onToggle={() => toggleMenu('naming')}
              onClose={closeMenu}
              onSelectTopic={handleSelectTopic}
            />
            <PartnersMenu
              isOpen={activeMenu === 'partners'}
              onOpen={() => openMenu('partners')}
              onToggle={() => toggleMenu('partners')}
              onClose={closeMenu}
              onSelectTopic={handleSelectTopic}
            />
            <AboutMenu
              isOpen={activeMenu === 'about'}
              onOpen={() => openMenu('about')}
              onToggle={() => toggleMenu('about')}
              onClose={closeMenu}
              onSelectTopic={handleSelectTopic}
            />
          </nav>
        )}

        {isScrolled && (
          <form
            onSubmit={handleSearchFormSubmit}
            className={styles.stickySearchForm}
          >
            <Search className={styles.stickySearchIcon} aria-hidden="true" />
            <input
              type="search"
              placeholder="Try: AI marketing tool"
              value={headerSearch}
              onChange={(event) => onHeaderSearchChange(event.target.value)}
              className={styles.stickySearchInput}
              aria-label="Search names"
            />
            <button type="submit" className={styles.stickySearchBtn}>
              Search
            </button>
          </form>
        )}

        <div
          className={`${styles.headerActions} ${
            isScrolled ? styles.headerActionsScrolled : ''
          }`}
        >
          <Link to="/account" className={styles.headerIcon} aria-label="Account">
            <UserRound size={17} strokeWidth={1.7} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onOpenChat}
            className={styles.headerIcon}
            aria-label="Support chat"
          >
            <Headphones size={17} strokeWidth={1.7} aria-hidden="true" />
          </button>
          <a
            href="#search-domains"
            className={styles.headerIcon}
            aria-label="Shortlist"
          >
            <Heart size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className={`${styles.mobileToggle} ${
              isScrolled ? styles.mobileToggleScrolled : ''
            }`}
            aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMobileMenuOpen}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <MobileDrawerMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenChat={onOpenChat}
        onSelectDomainTopic={onSearchSubmit}
      />
    </header>
  );
};

export default SiteHeader;