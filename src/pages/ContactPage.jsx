import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  GmailBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
  WhatsAppBrandIcon,
  XBrandIcon,
} from '../components/SocialIcons';
import WhatsAppIcon from '../components/WhatsAppIcon';
import PageMeta from '../components/PageMeta';
import Tilt3D from '../components/Tilt3D';
import GoldSelect from '../components/GoldSelect';
import { BRAND } from '../data/luxtrilData';
import { submitLuxtrilForm } from '../utils/submitToApi';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const BHUBANESWAR_EMBED_URL = GOOGLE_MAPS_API_KEY
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
      GOOGLE_MAPS_API_KEY
    )}&q=Bhubaneswar,Odisha,India&zoom=12`
  : BRAND.googleMapsFallbackEmbed;

function XMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Booking question',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'submitting', message: '' });
    try {
      await submitLuxtrilForm('contact_support', formData);
      setStatus({
        state: 'success',
        message: 'Thank you for reaching out. Our team will reply by email.',
      });
      setFormData({
        name: '',
        email: '',
        topic: 'Booking question',
        message: '',
      });
    } catch {
      setStatus({
        state: 'error',
        message: `We could not reach the submission endpoint right now. Please email us directly at ${BRAND.contacts.officialEmail} or chat on WhatsApp (${BRAND.contacts.phoneDisplay}).`,
      });
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & support · LUXTRIL"
        description="Get in touch with LUXTRIL for booking questions, salon owner support, or privacy enquiries. Serving Bhubaneswar, Odisha, India."
        path="/contact"
      />

      {/* A. Contact Introduction */}
      <section className="page-hero lux-hero-surface">
        <div className="explore-hero-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="page-hero-grid" style={{ alignItems: 'center' }}>
            <div>
              <span className="hero-eyebrow-pill" style={{ marginBottom: 20 }}>
                <span className="live-beacon" aria-hidden="true">
                  <span className="live-beacon-ring" />
                  <span className="live-beacon-core" />
                </span>
                <span>Get in touch</span>
              </span>
              <h1 className="display-xl" style={{ marginTop: 6 }}>
                Tell us what&apos;s on
                <br />
                <em className="gold-shimmer">your mind.</em>
              </h1>
              <p className="lead-copy">
                We&apos;re happy to help. Send us a message below and our team will reply
                by email, or reach out directly using our verified support channels.
              </p>
              <div className="page-hero-actions">
                <a href="#contact" className="btn btn-gold btn-hero-primary">
                  Send a message <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#location" className="btn btn-outline">
                  Bhubaneswar map <MapPin size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero-media-enhanced">
              <div className="home-portrait-glow" aria-hidden="true" />
              <Tilt3D className="explore-portrait-tilt" maxTilt={5.5} perspective={1150}>
                <div className="story-3d-backplate explore-3d-backplate" aria-hidden="true" />
                <div className="page-hero-media">
                  <img
                    src={BRAND.images.heroEditorial}
                    alt="LUXTRIL grooming tools arranged on dark slate in warm lighting"
                  />
                </div>
                <div className="hero-feature-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Support · Direct</small>
                    <b>WhatsApp &amp; email ready</b>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      {/* B. Contact Information + C. Gold-Accented Contact Form */}
      <section className="section-pad lux-glow-section-alt">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="contact-main-grid">
            <div>
              <span className="eyebrow">Verified contact details</span>
              <h2 className="display-md" style={{ marginTop: 14, marginBottom: 24 }}>
                Direct <em>channels.</em>
              </h2>
              <div className="contact-detail-card-list">

              <div className="contact-detail-block">
                <div className="contact-detail-label">General Email</div>
                <a
                  href={`mailto:${BRAND.contacts.officialEmail}`}
                  className="contact-detail-value"
                >
                  <Mail size={18} style={{ color: 'var(--gold)' }} aria-hidden="true" />
                  {BRAND.contacts.officialEmail}
                </a>
                <p className="contact-detail-note">
                  General enquiries and salon partnership requests.
                </p>
              </div>

              <div className="contact-detail-block">
                <div className="contact-detail-label">Support &amp; Privacy</div>
                <div style={{ display: 'grid', gap: 8 }}>
                  <a
                    href={`mailto:${BRAND.contacts.supportEmail}`}
                    className="contact-detail-value"
                  >
                    <HelpCircle
                      size={18}
                      style={{ color: 'var(--gold)' }}
                      aria-hidden="true"
                    />
                    {BRAND.contacts.supportEmail}
                  </a>
                  <a
                    href={`mailto:${BRAND.contacts.privacyEmail}`}
                    className="body-copy"
                    style={{ color: 'var(--gold-champagne)' }}
                  >
                    Privacy officer: {BRAND.contacts.privacyEmail}
                  </a>
                </div>
              </div>

              <div className="contact-detail-block">
                <div className="contact-detail-label">Phone &amp; WhatsApp</div>
                <a
                  href={BRAND.contacts.whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-value"
                >
                  <Phone size={18} style={{ color: 'var(--gold)' }} aria-hidden="true" />
                  {BRAND.contacts.phoneDisplay}
                </a>
                <p className="contact-detail-note">
                  Chat with the LUXTRIL team on WhatsApp.
                </p>
              </div>

              <div className="contact-detail-block">
                <div className="contact-detail-label">Service Area</div>
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-value"
                >
                  <MapPin size={18} style={{ color: 'var(--gold)' }} aria-hidden="true" />
                  {BRAND.locationLabel}
                </a>
                <p className="contact-detail-note">
                  General launch area — not a walk-in office address.
                </p>
              </div>

              <div className="contact-detail-block">
                <div className="contact-detail-label">Follow us</div>
                <div className="footer-socials" style={{ marginTop: 6 }}>
                  <a
                    href={BRAND.socials[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn social-brand-ig"
                    aria-label="LUXTRIL on Instagram"
                    title="Instagram"
                  >
                    <InstagramBrandIcon />
                  </a>
                  <a
                    href={BRAND.socials[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn social-brand-in"
                    aria-label="LUXTRIL on LinkedIn"
                    title="LinkedIn"
                  >
                    <LinkedInBrandIcon />
                  </a>
                  <a
                    href={BRAND.socials[2].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn social-brand-x"
                    aria-label="LUXTRIL on X"
                    title="X"
                  >
                    <XBrandIcon />
                  </a>
                  <a
                    href={BRAND.contacts.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn social-brand-wa"
                    aria-label="LUXTRIL on WhatsApp"
                    title="WhatsApp"
                  >
                    <WhatsAppBrandIcon />
                  </a>
                  <a
                    href={`mailto:${BRAND.contacts.officialEmail}`}
                    className="social-icon-btn social-brand-mail"
                    aria-label="Email LUXTRIL"
                    title="Email"
                  >
                    <GmailBrandIcon />
                  </a>
                </div>
              </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="form-panel" id="contact">
              <span className="eyebrow">Send a message</span>
              <h3 style={{ marginTop: 12 }}>How can we help?</h3>
              <p>
                We&apos;re happy to help. Send us a message below and our team will reply
                by email.
              </p>

              <form className="lux-form" onSubmit={handleSubmit}>
                <div className="form-row-two">
                  <div className="lux-field">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="lux-input"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="lux-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="lux-input"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="lux-field">
                  <label htmlFor="contact-topic">What can we help with?</label>
                  <GoldSelect
                    id="contact-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={(val) =>
                      setFormData((prev) => ({ ...prev, topic: val }))
                    }
                    options={[
                      'Booking question',
                      'Salon owner support',
                      'Something else',
                    ]}
                  />
                </div>

                <div className="lux-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="lux-textarea"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-gold"
                  disabled={status.state === 'submitting'}
                >
                  {status.state === 'submitting' ? 'Sending…' : 'Send message'}{' '}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>

                {status.state !== 'idle' && status.message && (
                  <div
                    role="status"
                    className={`form-status${status.state === 'error' ? ' form-status-error' : ''}`}
                  >
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* D. Interactive Google Maps — Bhubaneswar, Odisha, India */}
      <section className="section-pad lux-glow-section" id="location">
        <div className="lux-section-arc arc-bl" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="map-section-card">
            <div className="map-section-header">
              <div>
                <span className="eyebrow">Where we are live</span>
                <h2 className="display-lg">{BRAND.locationLabel}</h2>
                <p>
                  Our first neighbourhood service area covering areas such as Saheed
                  Nagar, Unit-4, Old Town, Patia and Jaydev Vihar. Zoom and explore the
                  city map below.
                </p>
              </div>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Open in Google Maps <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title="Interactive Google Map of Bhubaneswar, Odisha, India"
                src={BHUBANESWAR_EMBED_URL}
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <p className="map-disclaimer">
              <MapPin size={15} aria-hidden="true" />
              Map displays Bhubaneswar, Odisha as LUXTRIL&apos;s general service region,
              not a verified walk-in office address.
            </p>
          </div>
        </div>
      </section>

      {/* E. Support CTA */}
      <section className="section-pad">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Need quick answers?</span>
              <h2 className="display-lg">
                Visit our <em>Help Centre.</em>
              </h2>
              <p>
                Browse answers about booking, payments, cancellations and salon
                registration, or start a WhatsApp chat directly.
              </p>
            </div>
            <div className="final-cta-actions">
              <a
                href={BRAND.contacts.whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                <WhatsAppIcon size={17} /> Chat on WhatsApp
              </a>
              <Link to="/faq" className="btn btn-outline">
                FAQs &amp; Help Centre <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
