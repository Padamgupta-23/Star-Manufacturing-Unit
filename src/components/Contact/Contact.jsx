import React from 'react';
import { ROUTES } from '../../data/manufacturingData';
import styles from './Contact.module.css';

/**
 * Contact Component
 * -----------------
 * Dark navy callout banner (`#contact`) offering direct navigation to both
 * the interactive Project Inquiry & Registration page and the Contact page.
 */
export default function Contact({ onNavigate }) {
  const handleNavigate = (event, route) => {
    event.preventDefault();
    onNavigate(route);
  };

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.copy}>
            <h2 id="contact-heading" className={styles.heading}>
              Let’s plan your next project.
            </h2>
            <p className={styles.body}>
              Discuss your component drawings, batch quantities, material
              specifications, and target delivery schedule with our engineering
              and procurement team.
            </p>
          </div>

          <div className={styles.actions}>
            <a
              href="#inquiry"
              className={styles.ctaPrimary}
              onClick={(e) => handleNavigate(e, ROUTES.INQUIRY)}
            >
              View inquiry details
            </a>
            <a
              href="#contact"
              className={styles.ctaSecondary}
              onClick={(e) => handleNavigate(e, ROUTES.CONTACT)}
            >
              Contact & facility info
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
