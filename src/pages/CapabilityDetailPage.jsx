import React from 'react';
import { CAPABILITIES_DATA, ROUTES } from '../data/manufacturingData';
import styles from './Pages.module.css';

/**
 * CapabilityDetailPage
 * --------------------
 * Renders a focused specification page for a single capability
 * (Precision fabrication, Assembly support, or Quality inspection)
 * with deliverables, lead times, and a pre-filled inquiry shortcut.
 */
export default function CapabilityDetailPage({
  capabilityId,
  onNavigate,
  onStartInquiryForCapability,
}) {
  const capability =
    CAPABILITIES_DATA.find((item) => item.id === capabilityId) ||
    CAPABILITIES_DATA[0];

  return (
    <div>
      <section className={styles.pageHero}>
        <div className="container">
          <a
            href="#capabilities"
            className={styles.breadcrumb}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(ROUTES.CAPABILITIES);
            }}
          >
            ← All Capabilities
          </a>
          <h1 className={styles.pageTitle}>{capability.title}</h1>
          <p className={styles.pageLead}>{capability.description}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.gridTwo}>
            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Technical Highlights</h2>
              <ul className={styles.list}>
                {capability.highlights.map((point) => (
                  <li key={point} className={styles.listItem}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.panelDark}>
              <h2 className={styles.panelTitle}>
                Standard Deliverables & Lead Time
              </h2>
              <p className={styles.listItem}>
                Typical turnaround: <strong>{capability.leadTime}</strong>
              </p>
              <ul className={styles.list}>
                {capability.deliverables.map((doc) => (
                  <li key={doc} className={styles.listItem}>
                    {doc}
                  </li>
                ))}
              </ul>

              <div className={styles.buttonRow}>
                <button
                  type="button"
                  className={styles.btnGold}
                  onClick={() => onStartInquiryForCapability(capability.title)}
                >
                  Request quote for {capability.title}
                </button>
                <button
                  type="button"
                  className={styles.btnOutline}
                  onClick={() => onNavigate(ROUTES.HOME)}
                >
                  Return to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
