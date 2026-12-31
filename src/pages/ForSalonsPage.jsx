import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleCheck,
  Clock,
  Edit3,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smile,
  Star,
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import PageMeta from '../components/PageMeta';
import FaqAccordion from '../components/FaqAccordion';
import Tilt3D from '../components/Tilt3D';
import GoldSelect from '../components/GoldSelect';
import {
  BRAND,
  OWNER_BENEFITS,
  OWNER_FAQS,
  OWNER_HIGHLIGHTS,
  OWNER_PROBLEMS,
  OWNER_TOOLS,
  PARTNER_REVIEWS,
  PARTNERSHIP_STEPS,
  SALONS,
} from '../data/luxtrilData';
import { useBooking } from '../context/BookingContext';
import { submitLuxtrilForm } from '../utils/submitToApi';

const BENEFIT_ICONS = {
  arrow: ArrowUpRight,
  clock: Clock,
  rupee: IndianRupee,
  phone: Phone,
  pin: MapPin,
  edit: Edit3,
};

export default function ForSalonsPage() {
  const { openBooking } = useBooking();
  const [formData, setFormData] = useState({
    name: '',
    salon: '',
    contact: '',
    area: '',
    salonType: 'Barber shop',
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
      await submitLuxtrilForm('salon_partnership', formData);
      setStatus({
        state: 'success',
        message:
          'Thank you for reaching out. Your salon partnership enquiry has been submitted to our team.',
      });
      setFormData({
        name: '',
        salon: '',
        contact: '',
        area: '',
        salonType: 'Barber shop',
      });
    } catch {
      setStatus({
        state: 'error',
        message: `We could not reach the submission endpoint right now. Please send your salon details directly via WhatsApp (${BRAND.contacts.phoneDisplay}) or email ${BRAND.contacts.officialEmail}.`,
      });
    }
  };

  return (
    <>
      <PageMeta
        title="For salon owners · LUXTRIL"
        description="Bring your neighbourhood salon online with LUXTRIL. Showcase your services, prices and timings so nearby customers can book ahead."
        path="/for-salons"
      />

      {/* Hero */}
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
                <span>For the hands behind the haircut</span>
              </span>
              <h1 className="display-xl" style={{ marginTop: 6 }}>
                Grow your salon.
                <br />
                <em className="gold-shimmer">Fill your chairs.</em>
              </h1>
              <p className="lead-copy">
                Partner with LUXTRIL and turn empty slots into booked appointments.
                Customers choose a service and time before they leave home, so they
                arrive when it&apos;s their turn—not wait around for a serial number.
              </p>

              <div className="page-hero-actions">
                <a href="#connect" className="btn btn-gold">
                  Become a partner <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href="#partner" className="btn btn-outline">
                  See how it works
                </a>
              </div>

              <p className="fine-note" style={{ marginTop: 28 }}>
                <span className="stars-gold" aria-hidden="true">
                  ★★★★★
                </span>
                4.9 / 5 from early partner salons · illustrative preview
              </p>
            </div>

            <Tilt3D className="owner-showcase-tilt" maxTilt={5} perspective={1200}>
              <div className="owner-profile-showcase">
                <div className="owner-profile-bg">
                  <img
                    src={BRAND.images.salonClassic}
                    alt="Contemporary salon ready to go online"
                  />
                </div>
                <div className="verified-profile-card tilt-layer-high">
                  <div className="verified-profile-top">
                    <img
                      src={BRAND.logo}
                      alt="LUXTRIL emblem"
                      className="verified-profile-logo"
                    />
                    <span className="verified-badge">
                      <ShieldCheck size={13} aria-hidden="true" /> Verified Profile
                    </span>
                  </div>
                  <h3>{SALONS[0].name}</h3>
                  <p className="verified-profile-area">
                    <MapPin size={13} aria-hidden="true" />
                    {SALONS[0].area}, Bhubaneswar
                  </p>
                  <div className="verified-profile-rating">
                    <Star size={14} fill="currentColor" aria-hidden="true" />
                    {SALONS[0].rating} <small>({SALONS[0].reviews} reviews)</small>
                  </div>
                  <div className="verified-tags">
                    {SALONS[0].tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-gold btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => openBooking(SALONS[0])}
                  >
                    View salon profile <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Tilt3D>
          </div>
        </div>
      </section>

      {/* Spotlight & Everyday Tools */}
      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-tr" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="editorial-split">
            <div className="editorial-split-copy">
              <span className="eyebrow">The tools for your everyday</span>
              <h2 className="display-lg">
                More than a listing.
                <br />
                <em>Your place.</em>
              </h2>
              <p>
                Reach more local customers, showcase your services and make appointment
                management simpler with LUXTRIL.
              </p>
              <ul className="owner-checklist">
                {OWNER_TOOLS.map((tool) => (
                  <li key={tool}>
                    <CircleCheck size={18} aria-hidden="true" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
              <p className="editorial-split-subline">
                Keep the familiar welcome. Let the online details help new neighbours
                find their way to your chair.
              </p>
            </div>

            <div className="form-panel">
              <span className="eyebrow">Bring your salon into the spotlight</span>
              <h3 style={{ marginTop: 14 }}>Your salon. Online and in demand.</h3>
              <p>
                Bring your services, prices and available times online, so customers can
                book ahead instead of arriving to wait for a serial number.
              </p>
              <ul className="owner-checklist" style={{ marginBottom: 24 }}>
                {OWNER_HIGHLIGHTS.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#connect" className="btn btn-gold">
                Bring My Salon Online <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad lux-glow-section-alt">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Why partner with LUXTRIL</span>
              <h2 className="display-lg">
                Built to fill your <em>calendar.</em>
              </h2>
            </div>
            <p className="section-head-note">
              Everything a neighbourhood salon needs to be discovered, booked and
              remembered—without extra admin.
            </p>
          </div>

          <div className="six-grid">
            {OWNER_BENEFITS.map((item) => {
              const Icon = BENEFIT_ICONS[item.iconKey] || ArrowUpRight;
              return (
                <article className="editorial-feature-card" key={item.title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-bl" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Problems we solve</span>
              <h2 className="display-lg">
                The daily headaches, <em>handled.</em>
              </h2>
            </div>
            <p className="section-head-note">
              LUXTRIL takes the repetitive parts off your counter so you can focus on the
              customer in your chair.
            </p>
          </div>

          <div className="six-grid">
            {OWNER_PROBLEMS.map((item, idx) => (
              <article className="editorial-feature-card" key={item.title}>
                <span className="home-service-num" style={{ display: 'block', marginBottom: 14 }}>
                  0{idx + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Steps */}
      <section className="section-pad lux-glow-section-alt" id="partner">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">How partnership works</span>
              <h2 className="display-lg">
                From hello to your <em>first booking.</em>
              </h2>
            </div>
            <p className="section-head-note">
              Four simple steps. Most salons are ready to take bookings within a few
              days.
            </p>
          </div>

          <div className="steps-four-grid">
            {PARTNERSHIP_STEPS.map((step) => (
              <div className="step-card" key={step.num}>
                <span className="step-card-num">{step.num}</span>
                <div className="step-divider" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Testimonials */}
      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-tr" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Early partner voices</span>
              <h2 className="display-lg">
                4.9 average <em>early-partner rating.</em>
              </h2>
            </div>
            <Link to="/reviews" className="text-link">
              All reviews <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="reviews-preview-grid">
            {PARTNER_REVIEWS.map((review) => (
              <article className="review-card" key={review.location}>
                <div className="review-card-glow" aria-hidden="true" />
                <div>
                  <div className="review-card-top">
                    <span className="stars-gold">★★★★★</span>
                    <span className="review-rating-pill">{review.rating}</span>
                  </div>
                  <p className="review-quote">{review.quote}</p>
                </div>
                <div className="review-author">
                  <span className="review-avatar">
                    <img src={review.avatar} alt={review.name} loading="lazy" />
                  </span>
                  <div className="review-author-info">
                    <b>{review.name}</b>
                    <small>{review.location}</small>
                  </div>
                  <span className="review-verified-pill">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    Partner
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="fine-note">
            <span className="fine-note-dot" aria-hidden="true" />
            Illustrative quotes for this website preview.
          </p>
        </div>
      </section>

      {/* Registration & Connect Form */}
      <section className="section-pad lux-glow-section-alt" id="connect">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="connect-grid">
            <div>
              <span className="eyebrow">Let&apos;s connect</span>
              <h2 className="display-lg" style={{ marginTop: 14, marginBottom: 16 }}>
                Ready to partner?
                <br />
                <em>Talk to us.</em>
              </h2>
              <p className="lead-copy">
                Choose whichever is easiest. We usually reply the same day.
              </p>

              <div className="direct-channel-list">
                <a
                  href={BRAND.contacts.whatsappPartnerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="direct-channel-card"
                >
                  <span className="direct-channel-icon" aria-hidden="true">
                    <WhatsAppIcon size={19} />
                  </span>
                  <div>
                    <b>WhatsApp</b>
                    <small>Chat with the partnership team</small>
                  </div>
                  <ArrowUpRight className="channel-arrow" size={16} aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${BRAND.contacts.officialEmail}?subject=Salon%20partnership%20enquiry`}
                  className="direct-channel-card"
                >
                  <span className="direct-channel-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <b>Email</b>
                    <small>{BRAND.contacts.officialEmail}</small>
                  </div>
                  <ArrowUpRight className="channel-arrow" size={16} aria-hidden="true" />
                </a>

                <Link to="/how-it-works" className="direct-channel-card">
                  <span className="direct-channel-icon" aria-hidden="true">
                    <Smile size={18} />
                  </span>
                  <div>
                    <b>Customer bookings</b>
                    <small>See how the customer side works</small>
                  </div>
                  <ArrowRight className="channel-arrow" size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="form-panel">
              <h3>Tell us about your salon</h3>
              <p>Share your details below and our partnership team will reach out.</p>

              <form className="lux-form" onSubmit={handleSubmit}>
                <div className="form-row-two">
                  <div className="lux-field">
                    <label htmlFor="owner-name">Your name</label>
                    <input
                      id="owner-name"
                      name="name"
                      type="text"
                      className="lux-input"
                      placeholder="Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="lux-field">
                    <label htmlFor="shop-name">Salon name</label>
                    <input
                      id="shop-name"
                      name="salon"
                      type="text"
                      className="lux-input"
                      placeholder="Your salon"
                      required
                      value={formData.salon}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="lux-field">
                  <label htmlFor="owner-email">Email or phone</label>
                  <input
                    id="owner-email"
                    name="contact"
                    type="text"
                    className="lux-input"
                    placeholder="How should we reach you?"
                    required
                    value={formData.contact}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-row-two">
                  <div className="lux-field">
                    <label htmlFor="owner-area">Neighbourhood</label>
                    <input
                      id="owner-area"
                      name="area"
                      type="text"
                      className="lux-input"
                      placeholder="e.g. Saheed Nagar"
                      value={formData.area}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="lux-field">
                    <label htmlFor="owner-type">Salon type</label>
                    <GoldSelect
                      id="owner-type"
                      name="salonType"
                      value={formData.salonType}
                      onChange={(val) =>
                        setFormData((prev) => ({ ...prev, salonType: val }))
                      }
                      options={[
                        'Barber shop',
                        'Unisex salon',
                        'Beauty parlour',
                        'Mixed / other',
                      ]}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-gold"
                  disabled={status.state === 'submitting'}
                >
                  {status.state === 'submitting' ? 'Sending…' : 'Send interest'}{' '}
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

      {/* Owner FAQs */}
      <section className="section-pad lux-glow-section">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="faq-split-layout">
            <div>
              <span className="eyebrow">Owner questions</span>
              <h2 className="display-lg" style={{ marginTop: 14, marginBottom: 16 }}>
                Good to <em>know.</em>
              </h2>
              <p className="body-copy">
                Clear details about listing your salon, managing bookings and choosing
                your schedule.
              </p>
            </div>
            <FaqAccordion items={OWNER_FAQS} defaultOpenIndex={-1} />
          </div>
        </div>
      </section>

      {/* Pre-footer CTA */}
      <section className="section-pad">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Your next customer is nearby</span>
              <h2 className="display-lg">
                Let&apos;s fill your <em>chairs.</em>
              </h2>
            </div>
            <div className="final-cta-actions">
              <a href="#connect" className="btn btn-gold">
                Become a partner <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
