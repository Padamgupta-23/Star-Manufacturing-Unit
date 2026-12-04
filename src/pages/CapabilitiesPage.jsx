import React from 'react';
import { CAPABILITIES_DATA, ROUTES } from '../data/manufacturingData';
import styles from './Pages.module.css';

/**
 * CapabilitiesPage
 * ----------------
 * Dedicated overview page comparing all manufacturing capabilities,
 * supported materials, standard tolerances, and direct links to each
 * individual capability specification page.
 */
export default function CapabilitiesPage({ onNavigate }) {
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
          <h1 className={styles.pageTitle}>Manufacturing Capabilities</h1>
          <p className={styles.pageLead}>
            End-to-end mechanical production support for procurement and
            operations teams—from precision CNC and sheet-metal fabrication to
            documented sub-assembly and final inspection.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.gridThree}>
            {CAPABILITIES_DATA.map((item) => (
              <article key={item.id} className={styles.panel}>
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  width={45}
                  height={45}
                />
                <h2 className={styles.panelTitle}>{item.title}</h2>
                <p className={styles.pageLead}>{item.description}</p>
                <ul className={styles.list}>
                  {item.highlights.map((point) => (
                    <li key={point} className={styles.listItem}>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className={styles.buttonRow}>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => onNavigate(item.route)}
                  >
                    Open specification
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.buttonRow}>
            <button
              type="button"
              className={styles.btnGold}
              onClick={() => onNavigate(ROUTES.INQUIRY)}
            >
              Register a project inquiry
            </button>
            <button
              type="button"
              className={styles.btnOutline}
              onClick={() => onNavigate(ROUTES.CONTACT)}
            >
              Contact engineering desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
