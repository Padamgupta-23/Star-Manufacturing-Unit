import React from 'react';
import {
  ROUTES,
  SECTORS_SERVED,
  WORKFLOW_STEPS,
} from '../../data/manufacturingData';
import styles from './Workflow.module.css';

/**
 * Workflow Component
 * ------------------
 * Explains the 4-stage production engagement process from DFM review to
 * documented dispatch, plus the industrial sectors served.
 */
export default function Workflow({ onNavigate }) {
  const handleStartInquiry = (event) => {
    event.preventDefault();
    onNavigate(ROUTES.INQUIRY);
  };

  return (
    <section className={styles.section} aria-labelledby="workflow-heading">
      <div className="container">
        <div className={styles.top}>
          <div>
            <p className={styles.eyebrow}>HOW WE WORK</p>
            <h2 id="workflow-heading" className={styles.heading}>
              From engineering drawing to verified dispatch
            </h2>
          </div>
          <a
            href="#inquiry"
            className={styles.startButton}
            onClick={handleStartInquiry}
          >
            Start a project registration →
          </a>
        </div>

        <ol className={styles.stepsGrid}>
          {WORKFLOW_STEPS.map((item) => (
            <li key={item.step} className={styles.stepCard}>
              <span className={styles.stepNumber}>{item.step}</span>
              <h3 className={styles.stepTitle}>{item.title}</h3>
              <p className={styles.stepSummary}>{item.summary}</p>
            </li>
          ))}
        </ol>

        <div className={styles.sectorsBox}>
          <h3 className={styles.sectorsTitle}>Industries & applications supported</h3>
          <ul className={styles.sectorsList}>
            {SECTORS_SERVED.map((sector) => (
              <li key={sector} className={styles.sectorTag}>
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
