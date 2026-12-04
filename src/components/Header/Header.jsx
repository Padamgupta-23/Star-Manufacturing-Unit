import React, { useEffect, useRef, useState } from 'react';
import { ROUTES } from '../../data/manufacturingData';
import styles from './Header.module.css';

const NAV_LINKS = [
  { label: 'Home', route: ROUTES.HOME, href: '#home' },
  { label: 'Capabilities', route: ROUTES.CAPABILITIES, href: '#capabilities' },
  { label: 'Contact', route: ROUTES.CONTACT, href: '#contact' },
];

/**
 * Header Component
 * ----------------
 * Persistent top navigation bar with brand lockup, active-page state,
 * mobile hamburger menu (`aria-expanded`), and a direct Inquiry CTA button.
 */
export default function Header({ activeRoute, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);

  // Close mobile drawer on Escape and return focus to toggle button
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // Collapse mobile drawer automatically when resizing to tablet/desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleViewportChange = (event) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  const handleRouteClick = (event, route) => {
    event.preventDefault();
    setIsMenuOpen(false);
    onNavigate(route);
  };

  // Treat any capability sub-page as active under Capabilities in the top nav
  const isRouteActive = (route) => {
    if (route === ROUTES.CAPABILITIES && activeRoute.startsWith('capability/')) {
      return true;
    }
    return activeRoute === route;
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.brand}
          onClick={(e) => handleRouteClick(e, ROUTES.HOME)}
        >
          <img
            src="/assets/logo.svg"
            alt=""
            aria-hidden="true"
            className={styles.logo}
            width={38}
            height={38}
          />
          <span className={styles.brandName}>STAR Manufacturing</span>
        </a>

        <button
          ref={toggleButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className={styles.hamburgerBar} aria-hidden="true" />
          <span className={styles.hamburgerBar} aria-hidden="true" />
          <span className={styles.hamburgerBar} aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
        >
          <ul className={styles.navList}>
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.route);
              return (
                <li key={item.route} className={styles.navItem}>
                  <a
                    href={item.href}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => handleRouteClick(e, item.route)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className={styles.navCtaItem}>
              <a
                href="#inquiry"
                className={styles.navCta}
                aria-current={activeRoute === ROUTES.INQUIRY ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, ROUTES.INQUIRY)}
              >
                Project Inquiry
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
