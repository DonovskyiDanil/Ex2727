import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { FAQ_SECTIONS, FAQ_TABS } from '../data/howItWorksData';
import styles from './FaqSection.module.sass';

const renderRuns = (runs, keyPrefix) => {
  if (!Array.isArray(runs)) return runs;

  return runs.map((run, index) => {
    if (typeof run === 'string') return run;
    if (!run.href) return run.text;

    return (
      <a
        key={`${keyPrefix}-${index}`}
        className={styles.faqAnswerLink}
        href={run.href}
        target="_blank"
        rel="noreferrer"
      >
        {run.text}
      </a>
    );
  });
};

const renderAnswer = (answer) => {
  if (typeof answer === 'string') return answer;

  return answer.map((block, index) => {
    if (block.type === 'list') {
      return (
        <ul key={index} className={styles.faqAnswerList}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>
              {renderRuns(item.content, `${index}-${itemIndex}`)}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className={styles.faqAnswerParagraph}>
        {renderRuns(block.content, `${index}`)}
      </p>
    );
  });
};

const FaqSection = ({ activeTab, onChangeTab }) => {
  const [openFaqs, setOpenFaqs] = useState({});

  const toggleFaq = (key) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const scrollToFaqSection = (id) => {
    onChangeTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="faq" className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        </div>

        <div className={styles.faqTabs}>
          {FAQ_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollToFaqSection(tab.id)}
              className={`${styles.faqTab} ${
                activeTab === tab.id ? styles.faqTabActive : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {FAQ_SECTIONS.map((section) => (
          <div key={section.id} id={section.id} className={styles.faqGroup}>
            <h3 className={styles.faqGroupTitle}>{section.title}</h3>

            <div className={styles.faqList}>
              {section.items.map((item, idx) => {
                const key = `${section.id}-${idx}`;
                const isOpen = !!openFaqs[key];
                return (
                  <div
                    key={key}
                    className={`${styles.faqCard} ${
                      isOpen ? styles.faqCardOpen : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(key)}
                      className={styles.faqTrigger}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <span className={styles.faqIcon}>
                        {isOpen ? <X size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className={styles.faqAnswer}>
                        {renderAnswer(item.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FaqSection;