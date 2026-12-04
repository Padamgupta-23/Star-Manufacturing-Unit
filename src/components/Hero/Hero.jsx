import React from 'react';
import { HERO_METRICS, ROUTES } from '../../data/manufacturingData';
import styles from './Hero.module.css';

/**
 * Hero Component
 * --------------
 * Primary landing section (`#home`) introducing Star Manufacturing Unit India,
 * featuring dual navigation CTAs (Explore capabilities & Register project inquiry),
 * the factory assembly line illustration, and a 4-stat industrial metrics bar.
 */
export default function Hero({ onNavigate }) {
  const handleNavigate = (event, route) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>MANUFACTURING SOLUTIONS · INDIA</p>
          <h1 id="hero-heading" className={styles.heading}>
            Built for precision.
            <br />
            Ready for scale.
          </h1>
          <p className={styles.body}>
            Practical manufacturing support from precision fabrication to
            sub-assembly and documented quality inspection—built for
            procurement and operations teams.
          </p>

          <div className={styles.actions}>
            <a
              href="#capabilities"
              className={styles.ctaPrimary}
              onClick={(e) => handleNavigate(e, ROUTES.CAPABILITIES)}
            >
              Explore capabilities
            </a>
            <a
              href="#inquiry"
              className={styles.ctaSecondary}
              onClick={(e) => handleNavigate(e, ROUTES.INQUIRY)}
            >
              Register project inquiry
            </a>
          </div>
        </div>

        <div className={styles.media}>
          <img
            src="/assets/factory.webp"
            alt="Illustrated manufacturing assembly line"
            className={styles.illustration}
            width={720}
            height={460}
          />
        </div>
      </div>

      {/* Industrial readiness metrics strip */}
      <div className="container">
        <ul className={styles.metrics} aria-label="Operational benchmarks">
          {HERO_METRICS.map((metric) => (
            <li key={metric.label} className={styles.metricCard}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
