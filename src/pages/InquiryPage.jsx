import React, { useState } from 'react';
import { CAPABILITIES_DATA, ROUTES } from '../data/manufacturingData';
import styles from './Pages.module.css';

/**
 * InquiryPage
 * -----------
 * Dedicated Project Inquiry & Online Registration page.
 * Combines the required preparation checklist from `inquiry.html` with
 * an accessible, client-side validated registration form that produces an
 * immediate reference summary (no external data collection).
 */
export default function InquiryPage({ preselectedCapability, onNavigate }) {
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    email: '',
    capability: preselectedCapability || CAPABILITIES_DATA[0].title,
    quantity: '',
    targetDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.company.trim()) {
      nextErrors.company = 'Please enter your company or unit name.';
    }
    if (!formData.contactName.trim()) {
      nextErrors.contactName = 'Please enter a contact person name.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!formData.quantity.trim()) {
      nextErrors.quantity = 'Please enter an estimated batch quantity.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmittedSummary({
      referenceId: `SMU-${Math.floor(100000 + Math.random() * 900000)}`,
      ...formData,
    });
  };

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
          <h1 className={styles.pageTitle}>
            Project Inquiry & Online Registration
          </h1>
          <p className={styles.pageLead}>
            Register your upcoming fabrication, assembly, or inspection
            requirement to receive a structured DFM review and batch schedule.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.gridTwo}>
            {/* Left column: Preparation checklist & notice */}
            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Before You Submit</h2>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  Prepare component drawings (PDF, DXF, or STEP format).
                </li>
                <li className={styles.listItem}>
                  Confirm required batch quantity and recurring monthly volume.
                </li>
                <li className={styles.listItem}>
                  Note material grade, surface finish, and critical tolerances.
                </li>
                <li className={styles.listItem}>
                  Include your target delivery date and inspection requirements.
                </li>
              </ul>

              <div className={styles.buttonRow}>
                <a href="./inquiry.html" className={styles.btnOutline}>
                  Open static inquiry sheet
                </a>
              </div>
            </div>

            {/* Right column: Interactive client-side registration form */}
            <div className={styles.panel}>
              <h2 className={styles.panelTitle}>Register Project Details</h2>

              {submittedSummary ? (
                <div className={styles.successBox} role="status">
                  <h3 className={styles.panelTitle}>
                    Inquiry Draft Prepared ({submittedSummary.referenceId})
                  </h3>
                  <p className={styles.pageLead}>
                    Thank you, <strong>{submittedSummary.contactName}</strong> (
                    {submittedSummary.company}). Your local inquiry summary for{' '}
                    <strong>{submittedSummary.capability}</strong> (Qty:{' '}
                    {submittedSummary.quantity}) is ready.
                  </p>
                  <div className={styles.buttonRow}>
                    <button
                      type="button"
                      className={styles.btnPrimary}
                      onClick={() => setSubmittedSummary(null)}
                    >
                      Register another project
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
              ) : (
                <form
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className={styles.fieldGroup}>
                    <label htmlFor="company" className={styles.label}>
                      Company / Organization *
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className={styles.input}
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g., Apex Industrial Systems Pvt. Ltd."
                    />
                    {errors.company && (
                      <span className={styles.errorText}>{errors.company}</span>
                    )}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="contactName" className={styles.label}>
                      Contact Person *
                    </label>
                    <input
                      id="contactName"
                      name="contactName"
                      type="text"
                      className={styles.input}
                      value={formData.contactName}
                      onChange={handleChange}
                      placeholder="Full name"
                    />
                    {errors.contactName && (
                      <span className={styles.errorText}>
                        {errors.contactName}
                      </span>
                    )}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="email" className={styles.label}>
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={styles.input}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                    />
                    {errors.email && (
                      <span className={styles.errorText}>{errors.email}</span>
                    )}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="capability" className={styles.label}>
                      Primary Capability Needed
                    </label>
                    <select
                      id="capability"
                      name="capability"
                      className={styles.select}
                      value={formData.capability}
                      onChange={handleChange}
                    >
                      {CAPABILITIES_DATA.map((cap) => (
                        <option key={cap.id} value={cap.title}>
                          {cap.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="quantity" className={styles.label}>
                      Estimated Batch Quantity *
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      className={styles.input}
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="e.g., 250 units / month"
                    />
                    {errors.quantity && (
                      <span className={styles.errorText}>
                        {errors.quantity}
                      </span>
                    )}
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="targetDate" className={styles.label}>
                      Target Delivery Date
                    </label>
                    <input
                      id="targetDate"
                      name="targetDate"
                      type="date"
                      className={styles.input}
                      value={formData.targetDate}
                      onChange={handleChange}
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="notes" className={styles.label}>
                      Material & Specification Notes (Do not enter confidential
                      data)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      className={styles.textarea}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Material grade, surface finish, or inspection requirements"
                    />
                  </div>

                  <button type="submit" className={styles.btnPrimary}>
                    Submit Project Registration
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
