import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { CATEGORY_TAGS } from '../data/howItWorksData';
import styles from './DomainSearchSection.module.sass';

const DomainSearchSection = ({
  domainSearch,
  onDomainSearchChange,
  onSearchSubmit,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = domainSearch.trim() || selectedCategory || 'brand';
    onSearchSubmit(query);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="search-domains" className={styles.domainSearchSection}>
      <div className={styles.container}>
        <div className={styles.searchIntro}>
    </div>
        <form onSubmit={handleSubmit} className={styles.domainForm}>
          <Search className={styles.domainInputIcon} />
          <input
            type="text"
            value={domainSearch}
            onChange={(e) => onDomainSearchChange(e.target.value)}
            placeholder="Search 2M+ Premium Domains"
            className={styles.domainInput}
          />
          <button
            type="submit"
            aria-label="Search domains"
            className={styles.domainSubmitBtn}
          >
            <Search size={16} strokeWidth={2.5} />
          </button>
        </form>

        <div className={styles.tagRow}>
          {CATEGORY_TAGS.map((tag) => {
            const active = selectedCategory === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  const nextCategory = active ? '' : tag;
                  setSelectedCategory(nextCategory);
                  onDomainSearchChange(nextCategory);
                }}
                className={`${styles.tagPill} ${
                  active ? styles.tagPillActive : ''
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className={styles.searchDivider} />
      </div>
    </section>
  );
};

export default DomainSearchSection;