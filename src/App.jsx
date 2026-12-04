import React, { useEffect, useState } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Capabilities from './components/Capabilities/Capabilities';
import Workflow from './components/Workflow/Workflow';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import CapabilitiesPage from './pages/CapabilitiesPage';
import CapabilityDetailPage from './pages/CapabilityDetailPage';
import InquiryPage from './pages/InquiryPage';
import ContactPage from './pages/ContactPage';
import { ROUTES } from './data/manufacturingData';
import styles from './App.module.css';

/**
 * Resolves the initial route from the URL hash so direct links and
 * browser back/forward navigation work smoothly on static hosting.
 */
function getRouteFromHash() {
  const rawHash = window.location.hash.replace(/^#/, '');
  const validRoutes = Object.values(ROUTES);
  return validRoutes.includes(rawHash) ? rawHash : ROUTES.HOME;
}

/**
 * Root Application Component
 * --------------------------
 * Manages client-side page navigation across Home, Capabilities,
 * individual Capability Detail pages, Contact, and Project Inquiry,
 * while preserving persistent Header and Footer landmarks.
 */
export default function App() {
  const [activeRoute, setActiveRoute] = useState(getRouteFromHash);
  const [preselectedCapability, setPreselectedCapability] = useState('');

  // Sync state with browser Back/Forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (route) => {
    setActiveRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartInquiryForCapability = (capabilityTitle) => {
    setPreselectedCapability(capabilityTitle);
    navigate(ROUTES.INQUIRY);
  };

  const renderPage = () => {
    switch (activeRoute) {
      case ROUTES.CAPABILITIES:
        return <CapabilitiesPage onNavigate={navigate} />;
      case ROUTES.CAPABILITY_FABRICATION:
        return (
          <CapabilityDetailPage
            capabilityId="precision-fabrication"
            onNavigate={navigate}
            onStartInquiryForCapability={handleStartInquiryForCapability}
          />
        );
      case ROUTES.CAPABILITY_ASSEMBLY:
        return (
          <CapabilityDetailPage
            capabilityId="assembly-support"
            onNavigate={navigate}
            onStartInquiryForCapability={handleStartInquiryForCapability}
          />
        );
      case ROUTES.CAPABILITY_INSPECTION:
        return (
          <CapabilityDetailPage
            capabilityId="quality-inspection"
            onNavigate={navigate}
            onStartInquiryForCapability={handleStartInquiryForCapability}
          />
        );
      case ROUTES.CONTACT:
        return <ContactPage onNavigate={navigate} />;
      case ROUTES.INQUIRY:
        return (
          <InquiryPage
            preselectedCapability={preselectedCapability}
            onNavigate={navigate}
          />
        );
      case ROUTES.HOME:
      default:
        return (
          <>
            <Hero onNavigate={navigate} />
            <Capabilities onNavigate={navigate} />
            <Workflow onNavigate={navigate} />
            <Contact onNavigate={navigate} />
          </>
        );
    }
  };

  return (
    <div id="top" className={styles.page}>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>

      <Header activeRoute={activeRoute} onNavigate={navigate} />

      <main id="main-content" className={styles.main}>
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
