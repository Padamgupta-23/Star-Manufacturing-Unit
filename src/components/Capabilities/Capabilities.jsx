import React from 'react';
import { CAPABILITIES_DATA, ROUTES } from '../../data/manufacturingData';
import styles from './Capabilities.module.css';

/**
 * Capabilities Component
 * ----------------------
 * Displays the three core manufacturing capabilities (`#capabilities`) with
 * technical highlights, typical lead times, and a dedicated button on each
 * card to open its full specification page.
 */
export default function Capabilities({ onNavigate }) {
  const handleOpenDetail = (event, route) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="capabilities"
      className={styles.section}
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <p className={styles.eyebrow}>CORE PRODUCTION PILLARS</p>
            <h2 id="capabilities-heading" className={styles.heading}>
              Our capabilities
            </h2>
            <p className={styles.subheading}>
              Integrated fabrication, mechanical assembly, and stage-wise
              inspection under one roof for predictable production schedules.
            </p>
          </div>
          <a
            href="#capabilities"
            className={styles.viewAllLink}
            onClick={(e) => handleOpenDetail(e, ROUTES.CAPABILITIES)}
          >
            Compare all capabilities →
          </a>
        </div>

        <div className={styles.grid}>
          {CAPABILITIES_DATA.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardTop}>
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className={styles.icon}
                  width={45}
                  height={45}
                />
                <span className={styles.badge}>{item.shortTag}</span>
              </div>

              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDescription}>{item.description}</p>

              <ul className={styles.highlights}>
                {item.highlights.map((point) => (
                  <li key={point} className={styles.highlightItem}>
                    {point}
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <span className={styles.leadTime}>
                  Lead time: <strong>{item.leadTime}</strong>
                </span>
                <a
                  href={`#${item.route}`}
                  className={styles.cardButton}
                  onClick={(e) => handleOpenDetail(e, item.route)}
                >
                  View details →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
