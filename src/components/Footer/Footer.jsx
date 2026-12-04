import React from 'react';
import { ROUTES } from '../../data/manufacturingData';
import styles from './Footer.module.css';

/**
 * Footer Component
 * ----------------
 * Multi-column responsive dark navy footer providing brand identity,
 * direct links to every capability and registration page, facility hours,
 * and a back-to-top anchor.
 */
export default function Footer({ onNavigate }) {
  const handleRoute = (event, route) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Column 1: Brand & Mission */}
          <div className={styles.brandCol}>
            <div className={styles.brandRow}>
              <img
                src="/assets/logo.svg"
                alt=""
                aria-hidden="true"
                className={styles.logo}
                width={32}
                height={32}
              />
              <span className={styles.brandName}>STAR Manufacturing</span>
            </div>
            <p className={styles.tagline}>
              Fabrication · Assembly · Inspection
            </p>
            <p className={styles.summary}>
              Precision mechanical manufacturing partner in India supporting
              procurement and operations teams with repeatable, documented
              production.
            </p>
          </div>

          {/* Column 2: Capabilities */}
          <div>
            <h2 className={styles.colHeading}>Capabilities</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="#capabilities"
                  className={styles.link}
                  onClick={(e) => handleRoute(e, ROUTES.CAPABILITIES)}
                >
                  All Capabilities
                </a>
              </li>
              <li>
                <a
                  href={`#${ROUTES.CAPABILITY_FABRICATION}`}
                  className={styles.link}
                  onClick={(e) =>
                    handleRoute(e, ROUTES.CAPABILITY_FABRICATION)
                  }
                >
                  Precision Fabrication
                </a>
              </li>
              <li>
                <a
                  href={`#${ROUTES.CAPABILITY_ASSEMBLY}`}
                  className={styles.link}
                  onClick={(e) => handleRoute(e, ROUTES.CAPABILITY_ASSEMBLY)}
                >
                  Assembly Support
                </a>
              </li>
              <li>
                <a
                  href={`#${ROUTES.CAPABILITY_INSPECTION}`}
                  className={styles.link}
                  onClick={(e) => handleRoute(e, ROUTES.CAPABILITY_INSPECTION)}
                >
                  Quality Inspection
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Procurement & Pages */}
          <div>
            <h2 className={styles.colHeading}>Procurement</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="#home"
                  className={styles.link}
                  onClick={(e) => handleRoute(e, ROUTES.HOME)}
                >
                  Home Overview
                </a>
              </li>
              <li>
                <a
                  href="#inquiry"
                  className={styles.link}
                  onClick={(e) => handleRoute(e, ROUTES.INQUIRY)}
                >
                  Project Registration
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={styles.link}
                  onClick={(e) => handleRoute(e, ROUTES.CONTACT)}
                >
                  Contact & Facility
                </a>
              </li>
              <li>
                <a href="./inquiry.html" className={styles.link}>
                  Static Inquiry Sheet
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Operations Info */}
          <div>
            <h2 className={styles.colHeading}>Operations Desk</h2>
            <ul className={styles.infoList}>
              <li>Industrial Estate, Pune, India</li>
              <li>Mon – Sat · 08:30 – 18:00 IST</li>
              <li>procurement@starmanufacturing.in</li>
              <li>ISO 9001:2015 Aligned QA</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © 2026 Star Manufacturing Unit India. All rights reserved.
          </p>
          <a
            href="#top"
            className={styles.topLink}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
