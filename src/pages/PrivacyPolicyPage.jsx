import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { BRAND, PRIVACY_DATA_ROWS } from '../data/luxtrilData';
import { submitLuxtrilForm } from '../utils/submitToApi';

export default function PrivacyPolicyPage() {
  const [formData, setFormData] = useState({ email: '', phone: '', reason: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', message: '' });
    try {
      await submitLuxtrilForm('account_deletion', formData);
      setStatus({
        state: 'success',
        message:
          'Your account deletion request has been submitted. A confirmation email will be sent once processing is complete.',
      });
      setFormData({ email: '', phone: '', reason: '' });
    } catch {
      setStatus({
        state: 'error',
        message: `We could not reach the submission endpoint right now. Please email ${BRAND.contacts.privacyEmail} directly with your account deletion request.`,
      });
    }
  };

  return (
    <>
      <PageMeta
        title="Privacy Policy · LUXTRIL"
        description="Luxtril privacy policy, user data practices, and account deletion information."
        path="/privacy-policy"
      />

      <section className="page-hero">
        <div className="container legal-container">
          <span className="eyebrow">Google Play compliant user data policy</span>
          <h1 className="display-xl">
            Privacy Policy for <em>Luxtril</em>
          </h1>
          <p className="lead-copy">
            Transparent data practices, privacy protection commitments, and user control
            for the Luxtril mobile application and web platform.
          </p>
          <p className="fine-note" style={{ marginTop: 22 }}>
            Effective Date: October 4, 2026 · Last Updated: October 4, 2026 ·
            Application: Luxtril (Android &amp; iOS)
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container legal-container">
          <div className="vision-card live" style={{ marginBottom: 40 }}>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              Our core commitment
            </span>
            <h2 className="display-md" style={{ marginBottom: 12 }}>
              Your data. <em>Your control.</em>
            </h2>
            <p className="body-copy">
              Luxtril does not sell personal or sensitive user data. Sensitive data in
              transit is protected using modern security standards, and you can request
              account and data deletion at any time.
            </p>
            <p className="body-copy" style={{ marginTop: 12, marginBottom: 0 }}>
              Privacy officer:{' '}
              <a
                href={`mailto:${BRAND.contacts.privacyEmail}`}
                style={{ color: 'var(--gold-champagne)' }}
              >
                {BRAND.contacts.privacyEmail}
              </a>{' '}
              · Support:{' '}
              <a
                href={`mailto:${BRAND.contacts.supportEmail}`}
                style={{ color: 'var(--gold-champagne)' }}
              >
                {BRAND.contacts.supportEmail}
              </a>
            </p>
          </div>

          <div className="legal-section">
            <h2>1. Who Operates Luxtril</h2>
            <p>
              This Privacy Policy applies to the Luxtril mobile application, website,
              and related services operated by {BRAND.legalName} (referred to as
              &ldquo;Luxtril&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;), the official developer entity registered on the Google
              Play Console.
            </p>
            <ul>
              <li>Official privacy email: {BRAND.contacts.privacyEmail}</li>
              <li>Support email: {BRAND.contacts.supportEmail}</li>
              <li>Entity: {BRAND.legalName}</li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>2. Information We Process</h2>
            <p>
              Luxtril provides an inventory of the categories of data it collects, the
              purpose for processing, and the related retention approach.
            </p>
            <div className="table-scroll">
              <table className="lux-table">
                <thead>
                  <tr>
                    <th>Data category</th>
                    <th>Examples and purpose</th>
                    <th>Processing and retention</th>
                  </tr>
                </thead>
                <tbody>
                  {PRIVACY_DATA_ROWS.map((row) => (
                    <tr key={row.category}>
                      <td>{row.category}</td>
                      <td>{row.examples}</td>
                      <td>{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="legal-section">
            <h2>3. How We Use Information</h2>
            <ul>
              <li>
                Service delivery: managing appointment schedules, salon bookings, stylist
                reservations and reminders.
              </li>
              <li>
                Account management: secure OTP/SMS identity verification, profile
                maintenance and passwordless authentication.
              </li>
              <li>
                Customer support: responding to enquiries, booking modifications,
                feedback and technical assistance.
              </li>
              <li>
                Safety and fraud prevention: protecting users and salon partners from
                abuse, unauthorised access and fraud.
              </li>
              <li>
                App optimisation: monitoring system health, resolving crash reports and
                improving the Luxtril experience.
              </li>
              <li>
                Luxtril does not sell, rent, or trade personal or sensitive user data to
                third-party data brokers or advertisers.
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>4. Device Permissions &amp; Choices</h2>
            <p>
              Luxtril requests Android runtime permissions only when they are necessary
              for specific features. You can grant or revoke these permissions at any
              time through Settings → Apps → Luxtril → Permissions on your device.
            </p>
            <ul>
              <li>
                ACCESS_FINE_LOCATION / ACCESS_COARSE_LOCATION: helps you find nearby
                premier salons and master stylists. If you decline it, you can enter a
                city or postal code manually.
              </li>
              <li>
                POST_NOTIFICATIONS: supports appointment reminders, booking-status
                updates and VIP offers. You can turn notifications on or off at any time.
              </li>
              <li>
                READ_MEDIA_IMAGES / CAMERA (optional): lets you add a profile photo or
                hairstyle/beard reference. Luxtril does not access your media library in
                the background.
              </li>
            </ul>
            <p>
              When sensitive permissions such as location are requested, Luxtril presents
              an in-app disclosure explaining what data is requested and why before the
              device permission prompt.
            </p>
          </div>

          <div className="legal-section">
            <h2>5. Sharing &amp; Third-Party Service Providers</h2>
            <p>
              We may share limited data with trusted providers that help operate Luxtril.
              Providers are subject to confidentiality and data-protection obligations.
            </p>
            <ul>
              <li>
                Salon partners and stylists: receive the name, appointment time and
                contact information needed to fulfil a booking.
              </li>
              <li>
                Cloud infrastructure: secure hosting and database services, such as
                Google Cloud Platform or AWS.
              </li>
              <li>
                Payment gateways: PCI-DSS compliant processors, such as Razorpay or
                Stripe. Luxtril does not store raw credit or debit card numbers on its
                servers.
              </li>
              <li>
                Communication services: SMS, transactional email, OTP verification and
                booking confirmations, including services such as Firebase Cloud
                Messaging or Twilio.
              </li>
              <li>
                Analytics and crash reporting: services such as Google Firebase Analytics
                and Crashlytics for performance monitoring and crash diagnosis.
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>6. Security &amp; Modern Encryption</h2>
            <p>
              Luxtril uses organisational and technical safeguards designed to protect
              personal data against loss, unauthorised access, alteration and disclosure.
            </p>
            <ul>
              <li>
                Encryption in transit: communications between the app, web servers and
                third-party APIs use modern TLS 1.3 / HTTPS.
              </li>
              <li>
                Encryption at rest: sensitive database records and backups are secured
                with AES-256 encryption.
              </li>
              <li>
                Access controls: role-based access restrictions and multi-factor
                authentication are used across administrative systems.
              </li>
              <li>
                Security reviews: vulnerability scans and code audits are conducted
                before major production releases.
              </li>
            </ul>
          </div>

          <div className="legal-section">
            <h2>7. Data Retention Policy</h2>
            <p>
              We retain personal information only for as long as necessary for the
              purposes described in this policy, unless a longer period is required or
              allowed by law.
            </p>
            <ul>
              <li>
                Active account data: retained while your Luxtril account remains active.
              </li>
              <li>
                Booking and financial records: retained for the statutory period required
                by financial and taxation laws.
              </li>
              <li>
                Analytics and server logs: anonymised or purged after 90–180 days.
              </li>
              <li>
                Deleted accounts: associated personal identification records are
                permanently removed or anonymised within 30 days.
              </li>
            </ul>
          </div>

          <div className="legal-section" id="delete-account">
            <h2>8. Account &amp; Data Deletion</h2>
            <p>
              Luxtril provides both an in-app deletion option and an external web-based
              request method. You do not need the app installed to request deletion of
              your account and personal data.
            </p>
            <ul>
              <li>
                In-app deletion: Open Luxtril App → Profile / Settings → Account &amp;
                Security → Delete Account.
              </li>
              <li>
                Web request: Use the request form below or email{' '}
                {BRAND.contacts.privacyEmail}.
              </li>
              <li>
                Processing &amp; confirmation: Your request is validated and completed
                within 30 days. A confirmation email is sent when processing is complete.
              </li>
            </ul>

            <div className="form-panel" style={{ marginTop: 28 }}>
              <h3>Submit deletion request online</h3>
              <p>
                Submit your registered details below to send an account deletion request
                to our privacy team, or email us directly.
              </p>

              <form className="lux-form" onSubmit={handleSubmit}>
                <div className="lux-field">
                  <label htmlFor="delete-email">Registered email address *</label>
                  <input
                    id="delete-email"
                    name="email"
                    type="email"
                    className="lux-input"
                    placeholder="yourname@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="lux-field">
                  <label htmlFor="delete-phone">
                    Registered phone number (optional)
                  </label>
                  <input
                    id="delete-phone"
                    name="phone"
                    type="tel"
                    className="lux-input"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="lux-field">
                  <label htmlFor="delete-reason">
                    Reason for deletion (optional feedback)
                  </label>
                  <textarea
                    id="delete-reason"
                    name="reason"
                    className="lux-textarea"
                    rows="3"
                    placeholder="Optional feedback"
                    value={formData.reason}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                  <button
                    type="submit"
                    className="btn btn-gold"
                    disabled={status.state === 'submitting'}
                  >
                    {status.state === 'submitting'
                      ? 'Submitting…'
                      : 'Submit deletion request'}
                  </button>
                  <a
                    href={`mailto:${BRAND.contacts.privacyEmail}?subject=Luxtril%20Account%20Deletion%20Request`}
                    className="text-link"
                  >
                    Email privacy team <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                {status.state !== 'idle' && status.message && (
                  <div
                    role="status"
                    className={`form-status${status.state === 'error' ? ' form-status-error' : ''}`}
                  >
                    {status.message}
                  </div>
                )}
              </form>

              <p className="fine-note" style={{ marginTop: 20, marginBottom: 0 }}>
                After confirmation, profile, authentication credentials, preferences and
                personal logs are deleted. Transaction invoices required for financial
                audits may be retained under applicable statutory laws.
              </p>
            </div>
          </div>

          <div className="legal-section">
            <h2>9. Children&apos;s Privacy</h2>
            <p>
              Luxtril is intended for a general audience and is not directed to children
              under 13, or under 16 in certain jurisdictions. We do not knowingly collect
              personal data from children. If we learn that a child provided personal
              information without verified parental consent, we will delete it. Parents
              or guardians may contact {BRAND.contacts.privacyEmail}.
            </p>
          </div>

          <div className="legal-section">
            <h2>10. International Processing &amp; Global Compliance</h2>
            <p>
              If you access Luxtril outside its primary host country, your information
              may be processed and stored on cloud servers configured for international
              security requirements and applicable global privacy obligations, including
              GDPR, CCPA/CPRA and India&apos;s Digital Personal Data Protection Act
              considerations.
            </p>
          </div>

          <div className="legal-section" style={{ borderBottom: 0 }}>
            <h2>11. Policy Updates &amp; Contact Us</h2>
            <p>
              Luxtril may update this policy to reflect new features, updated SDKs or
              legal revisions. We will provide notice of material changes through in-app
              notifications, email, or a prominent notice on this page before the updated
              policy takes effect.
            </p>
            <ul>
              <li>App name: Luxtril</li>
              <li>Developer entity: {BRAND.legalName}</li>
              <li>Privacy enquiries: {BRAND.contacts.privacyEmail}</li>
              <li>General support: {BRAND.contacts.supportEmail}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
