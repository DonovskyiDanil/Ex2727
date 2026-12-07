import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTEST_STEPS } from '../data/howItWorksData';
import g1Icon from '../../../assets/howItWorks/Icon2/g1.svg';
import g2Icon from '../../../assets/howItWorks/Icon2/g2.svg';
import g3Icon from '../../../assets/howItWorks/Icon2/g3.svg';
import cupIcon from '../../../assets/howItWorks/Cub/icon-27.svg';
import styles from './WaysAndContests.module.sass';

const ARROW_CLASSES = {
  arrow1: styles.arrow1,
  arrow2: styles.arrow2,
  arrow3: styles.arrow3,
};

const WaysAndContests = ({ onSelectManagedTab }) => {
  return (
    <>
      <section id="services" className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.pillBadge}>Our Services</div>
            <h2 className={styles.sectionTitle}>3 Ways To Use Atom</h2>
            <p className={styles.sectionSubtitle}>
              Atom offers 3 ways to get you a perfect name for your business.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div>
                <div className={styles.iconBoxBlue}>
                  <img
                    src={g1Icon}
                    alt="Launch a Contest"
                    className={styles.serviceIconImg}
                  />
                </div>
                <h3 className={styles.serviceTitle}>Launch a Contest</h3>
                <p className={styles.serviceText}>
                  Work with hundreds of creative experts to get custom name
                  suggestions for your business or brand. All names are
                  auto-checked for URL availability.
                </p>
              </div>
              <a href="#process" className={styles.primaryBtn}>
                <span>Launch a Contest</span>
                <span className={styles.buttonArrow}><ArrowRight size={25} /></span>
              </a>
            </div>

            <div className={styles.serviceCard}>
              <div>
                <div className={styles.iconBoxGreen}>
                  <img
                    src={g2Icon}
                    alt="Explore Names For Sale"
                    className={styles.serviceIconImg}
                  />
                </div>
                <h3 className={styles.serviceTitle}>Explore Names For Sale</h3>
                <p className={styles.serviceText}>
                  Our branding team has curated thousands of pre-made names
                  that you can purchase instantly. All names include a matching
                  URL and a complimentary Logo Design
                </p>
              </div>
              <a href="#search-domains" className={styles.primaryBtn}>
                <span>Explore Names For Sale</span>
                <span className={styles.buttonArrow}><ArrowRight size={25} /></span>
              </a>
            </div>

            <div className={styles.serviceCard}>
              <div>
                <div className={styles.iconBoxOrange}>
                  <img
                    src={g3Icon}
                    alt="Agency-level Managed Contests"
                    className={styles.serviceIconImg}
                  />
                </div>
                <h3 className={styles.serviceTitle}>
                  Agency-level Managed Contests
                </h3>
                <p className={styles.serviceText}>
                  Our Managed contests combine the power of crowdsourcing with
                  the rich experience of our branding consultants. Get a
                  complete agency-level experience at a fraction of Agency
                  costs
                </p>
              </div>
              <a
                href="#guided-service"
                onClick={onSelectManagedTab}
                className={styles.primaryBtn}
              >
                <span>Learn More</span>
                <span className={styles.buttonArrow}><ArrowRight size={25} /></span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className={styles.contestsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.trophyWrap}>
              <img
                src={cupIcon}
                alt="How Do Naming Contests Work?"
                width={70}
                height={30}
                className={styles.trophyImg}
              />
            </div>
            <h2 className={styles.sectionTitle}>How Do Naming Contests Work?</h2>
          </div>

          <div className={styles.contestStepsGrid}>
            {CONTEST_STEPS.map((item) => {
              const arrowClass = item.arrowKey ? ARROW_CLASSES[item.arrowKey] : null;
              return (
                <React.Fragment key={item.step}>
                  {arrowClass && (
                    <div className={`${styles.stepArrow} ${arrowClass}`}>
                      <ArrowRight size={20} strokeWidth={2.5} />
                    </div>
                  )}
                  <div className={styles.contestStepCard}>
                    <span className={styles.stepPill}>{item.step}</span>
                    <p className={styles.contestStepText}>{item.text}</p>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default WaysAndContests;