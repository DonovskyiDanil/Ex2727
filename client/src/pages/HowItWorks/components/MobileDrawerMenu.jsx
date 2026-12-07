import React, { useState, useEffect } from 'react';
import { X, ChevronDown } from 'lucide-react';
import logoImg from '../../../assets/logo.png';
import styles from './MobileDrawerMenu.module.sass';

const POPULAR_EXTENSIONS = [
  '.com',
  '.ai',
  '.si',
  '.io',
  '.co',
  '.net',
  '.dev',
  '.app',
];

const DRAWER_SECTIONS = [
  {
    id: 'premium-domains',
    label: 'Premium Domains',
    blocks: [
      {
        heading: null,
        links: [
          { label: 'Premium Domain Marketplace', href: '#search-domains' },
          { label: 'Ultra Premium Marketplace', href: '#search-domains' },
          { label: 'Sapphire Marketplace', href: '#search-domains' },
        ],
      },
      {
        heading: 'TOP DOMAIN COLLECTIONS',
        links: [
          {
            label: 'AI Domains',
            badge: 'Popular',
            badgeType: 'popular',
            href: '#search-domains',
          },
          {
            label: 'SI Domains',
            badge: 'Hot',
            badgeType: 'hot',
            href: '#search-domains',
          },
          { label: 'Premium SI Domains', href: '#search-domains' },
          { label: 'One-Word Domains', href: '#search-domains' },
          { label: 'Short Domains', href: '#search-domains' },
          { label: 'Domains for Rent', href: '#search-domains' },
          { label: 'Lease-to-Own Domains', href: '#search-domains' },
          { label: 'All Domain Collections', href: '#search-domains' },
        ],
      },
      {
        heading: 'DOMAIN SERVICES',
        links: [
          { label: 'Domain Broker', href: '#search-domains' },
          { label: 'AtomPay', href: '#search-domains' },
          { label: 'Domain Appraisal', href: '#search-domains' },
          { label: 'Domain Auctions', href: '#search-domains' },
        ],
      },
    ],
  },
  {
    id: 'register-domains',
    label: 'Register Domains',
    blocks: [
      {
        heading: null,
        links: [
          { label: 'Register a Domain', href: '#search-domains' },
          { label: 'AI Domain Name Generator', href: '#search-domains' },
          { label: 'Transfer a Domain', href: '#search-domains' },
        ],
      },
      {
        heading: 'POPULAR DOMAIN EXTENSIONS',
        type: 'extensions',
        extensions: POPULAR_EXTENSIONS,
        viewAllLabel: 'View all extensions',
        href: '#search-domains',
      },
      {
        heading: 'EXPLORE MORE',
        links: [
          {
            label: 'Schedule Domain Transfers',
            badge: 'New',
            badgeType: 'new',
            href: '#search-domains',
          },
          { label: 'WHOIS Domain Lookup', href: '#search-domains' },
        ],
      },
    ],
  },
  {
    id: 'naming-branding',
    label: 'Naming & Branding',
    blocks: [
      {
        heading: null,
        links: [
          { label: 'Name Your Company', href: '#contests-how-it-works' },
          { label: 'Hire Our Naming Agency', href: '#contests-how-it-works' },
          { label: 'Human Naming Contests', href: '#contests-how-it-works' },
        ],
      },
      {
        heading: 'FREE TOOLS',
        links: [
          { label: 'LLC Formation', href: '#contests-how-it-works' },
          { label: 'AI Naming Contest', href: '#contests-how-it-works' },
          { label: 'Business Name Generator', href: '#contests-how-it-works' },
          {
            label: 'How to Name a Business/Product',
            href: '#contests-how-it-works',
          },
          { label: 'Trademark Filing', href: '#contests-how-it-works' },
          { label: 'Trademark Search', href: '#contests-how-it-works' },
          { label: 'AI Name Testing', href: '#contests-how-it-works' },
          { label: 'AI Logo Generator', href: '#contests-how-it-works' },
          { label: 'AI Audience Testing', href: '#contests-how-it-works' },
          { label: 'Build a Brand', href: '#contests-how-it-works' },
        ],
      },
    ],
  },
  {
    id: 'partners',
    label: 'Partners',
    blocks: [
      {
        heading: null,
        links: [
          { label: 'Partner With Atom', href: '#footer' },
          { label: 'Partnership APIs', href: '#footer' },
          { label: 'MCP Server', href: '#footer' },
          { label: 'White Label Marketplace', href: '#footer' },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    blocks: [
      {
        heading: null,
        links: [
          { label: 'About Us', href: '#faq' },
          { label: 'Case Studies', href: '#faq' },
          { label: 'Testimonials', href: '#faq' },
          { label: 'Blog', href: '#faq' },
        ],
      },
    ],
  },
];

const getBadgeClass = (badgeType) => {
  if (badgeType === 'popular') return styles.badgePopular;
  if (badgeType === 'hot') return styles.badgeHot;
  if (badgeType === 'new') return styles.badgeNew;
  return '';
};

const MobileDrawerMenu = ({
  isOpen,
  onClose,
  onOpenChat,
  onSelectDomainTopic,
}) => {
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSection = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleExtensionClick = (ext, href) => {
    if (onSelectDomainTopic) {
      onSelectDomainTopic(ext);
    }
    onClose();
    if (href) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <aside
        className={styles.drawerPanel}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.drawerTop}>
          <a
            href="#top"
            onClick={onClose}
            className={styles.logoLink}
            aria-label="OpenBrief home"
          >
            <img
              src={logoImg}
              alt="OpenBrief"
              className={styles.logoImg}
            />
          </a>

          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.drawerBody}>
          {DRAWER_SECTIONS.map((section) => {
            const isExpanded = expandedId === section.id;
            return (
              <div key={section.id}>
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className={styles.navGroupBtn}
                  aria-expanded={isExpanded}
                >
                  <span>{section.label}</span>
                  <ChevronDown
                    size={16}
                    className={`${styles.chevronIcon} ${
                      isExpanded ? styles.chevronOpen : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className={styles.subList}>
                    {section.blocks.map((block, idx) => (
                      <React.Fragment key={block.heading || idx}>
                        {block.heading && (
                          <div className={styles.subGroupHeading}>
                            {block.heading}
                          </div>
                        )}

                        {block.type === 'extensions' ? (
                          <>
                            <div className={styles.extGrid}>
                              {block.extensions.map((ext) => (
                                <button
                                  key={ext}
                                  type="button"
                                  onClick={() =>
                                    handleExtensionClick(ext, block.href)
                                  }
                                  className={styles.extChip}
                                >
                                  {ext}
                                </button>
                              ))}
                            </div>
                            {block.viewAllLabel && (
                              <a
                                href={block.href}
                                onClick={onClose}
                                className={styles.subItemLink}
                              >
                                {block.viewAllLabel}
                              </a>
                            )}
                          </>
                        ) : (
                          block.links.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={onClose}
                              className={styles.subItemLink}
                            >
                              <span>{item.label}</span>
                              {item.badge && (
                                <span className={getBadgeClass(item.badgeType)}>
                                  {item.badge}
                                </span>
                              )}
                            </a>
                          ))
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <a href="#login" onClick={onClose} className={styles.utilityLink}>
            Login
          </a>
          <a href="#signup" onClick={onClose} className={styles.utilityLink}>
            Signup
          </a>
          <a
            href="tel:8475970044"
            onClick={onClose}
            className={styles.utilityLink}
          >
            (847) 597-0044
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenChat) onOpenChat();
            }}
            className={styles.utilityLink}
          >
            Chat
          </button>
          <a
            href="mailto:support@atom.com"
            onClick={onClose}
            className={styles.utilityLink}
          >
            Email
          </a>
          <a href="#faq" onClick={onClose} className={styles.utilityLink}>
            Help Desk
          </a>
          <a
            href="#search-domains"
            onClick={onClose}
            className={styles.utilityLink}
          >
            Shortlist
          </a>
        </div>
      </aside>
    </div>
  );
};

export default MobileDrawerMenu;