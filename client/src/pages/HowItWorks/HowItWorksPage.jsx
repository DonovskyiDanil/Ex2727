import React, { useState } from 'react';
import PromoBanner from './components/PromoBanner';
import SiteHeader from './components/SiteHeader';
import HeroSection from './components/HeroSection';
import WaysAndContests from './components/WaysAndContests';
import FaqSection from './components/FaqSection';
import DomainSearchSection from './components/DomainSearchSection';
import SiteFooter from './components/SiteFooter';
import FloatingWidgets from './components/FloatingWidgets';
import styles from './HowItWorksPage.module.sass';

const HowItWorksPage = () => {
  const [headerSearch, setHeaderSearch] = useState('');
  const [domainSearch, setDomainSearch] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeFaqTab, setActiveFaqTab] = useState('start-project');

  return (
    <div className={styles.pageWrapper}>
      <PromoBanner />

      <SiteHeader
        headerSearch={headerSearch}
        onHeaderSearchChange={setHeaderSearch}
        onSearchSubmit={setDomainSearch}
        onOpenChat={() => setIsChatOpen(true)}
      />

      <main>
        <HeroSection />
        <WaysAndContests
          onSelectManagedTab={() => setActiveFaqTab('guided-service')}
        />
        <FaqSection activeTab={activeFaqTab} onChangeTab={setActiveFaqTab} />
        <DomainSearchSection
          domainSearch={domainSearch}
          onDomainSearchChange={setDomainSearch}
          onSearchSubmit={setHeaderSearch}
        />
      </main>

      <SiteFooter />
      <FloatingWidgets
        isChatOpen={isChatOpen}
        onToggleChat={() => setIsChatOpen(true)}
        onCloseChat={() => setIsChatOpen(false)}
      />
    </div>
  );
};

export default HowItWorksPage;