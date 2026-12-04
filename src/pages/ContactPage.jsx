import React from 'react';
import { ROUTES } from '../data/manufacturingData';
import styles from './Pages.module.css';

/**
 * ContactPage
 * -----------
 * Dedicated Contact & Facility Information page for procurement and
 * operations teams evaluating Star Manufacturing Unit India.
 */
export default function ContactPage({ onNavigate }) {
  return (
    <div>
      <section className={styles.pageHero}>
        <div className="container">
          <a
            href="#home"
            className={styles.breadcrumb}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(ROUTES.HOME);
            }}
          >
            ← Back to Home
          </a>
          <h1 className={styles.pageTitle}>Contact & Facility Operations</h1>
          <p className={styles.pageLead}>
            Connect with our engineering and procurement desk for drawing
            reviews, vendor onboarding, and production scheduling.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.gridTwo}>
            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Procurement & Engineering Desk</h2>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <strong>Facility:</strong> Star Manufacturing Unit India,
                  Industrial Estate, Pune, Maharashtra
                </li>
                <li className={styles.listItem}>
                  <strong>Operating Hours:</strong> Monday – Saturday, 08:30 to
                  18:00 IST
                </li>
                <li className={styles.listItem}>
                  <strong>Procurement Email:</strong>{' '}
                  procurement@starmanufacturing.in
                </li>
                <li className={styles.listItem}>
                  <strong>Dispatch Coverage:</strong> Pan-India logistics &
                  export-ready crating
                </li>
              </ul>
            </div>

            <div className={styles.panelDark}>
              <h2 className={styles.panelTitle}>Ready to Share Drawings?</h2>
              <p className={styles.listItem}>
                Use our online project registration page to organize your
                component quantities, material grades, and target delivery
                window.
              </p>
              <div className={styles.buttonRow}>
                <button
                  type="button"
                  className={styles.btnGold}
                  onClick={() => onNavigate(ROUTES.INQUIRY)}
                >
                  Open Project Registration
                </button>
                <button
                  type="button"
                  className={styles.btnOutline}
                  onClick={() => onNavigate(ROUTES.CAPABILITIES)}
                >
                  Explore Capabilities
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
