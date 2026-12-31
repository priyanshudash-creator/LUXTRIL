import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  MapPin,
  Scissors,
  Smartphone,
  Star,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { BRAND } from '../data/luxtrilData';

const APP_HIGHLIGHTS = [
  {
    num: '01',
    icon: MapPin,
    title: 'Discover nearby salons',
    body: 'Browse trusted neighbourhood salons across Bhubaneswar right from your pocket.',
  },
  {
    num: '02',
    icon: Scissors,
    title: 'Compare services & prices',
    body: 'Explore haircuts, beard care, styling and everyday grooming before you leave home.',
  },
  {
    num: '03',
    icon: CalendarDays,
    title: 'Skip the serial number',
    body: 'Reserve an available time slot and walk straight in when your chair is ready.',
  },
];

export default function AppPage() {
  const [installNotice, setInstallNotice] = useState(
    'App installation is a preview here. No app store listing is connected.'
  );
  const [clicked, setClicked] = useState(false);

  const handleInstallPreview = () => {
    setClicked(true);
    setInstallNotice(
      'Thanks for your interest. LUXTRIL is currently a website preview; app installation is not enabled yet.'
    );
  };

  return (
    <>
      <PageMeta
        title="Install LUXTRIL · Your neighbourhood, booked"
        description="Discover salons, explore services and manage your bookings from wherever you are. LUXTRIL mobile app availability to be announced."
        path="/app"
      />

      {/* Cinematic Open-Canvas App Showcase */}
      <section className="app-hero-section">
        <div className="app-hero-ambient" aria-hidden="true" />
        <div className="container">
          <div className="app-showcase-grid">
            {/* Floating Phone Stage */}
            <div className="app-orbit-stage">
              <div className="app-orbit-ring app-orbit-ring-lg" aria-hidden="true" />
              <div className="app-orbit-ring app-orbit-ring-sm" aria-hidden="true" />
              <div className="app-stage-glow" aria-hidden="true" />

              <div className="app-phone-wrap">
                <img
                  src={BRAND.images.appInterface}
                  alt="LUXTRIL mobile app interface showing Luxtril home screen, services, and booking banner"
                  className="app-interface-img app-phone-float"
                />
                <div className="app-pedestal-shadow" aria-hidden="true" />
              </div>

              <div className="app-callouts">
                <div className="app-callout app-callout-tl">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Preview</small>
                    <b>Live in Bhubaneswar</b>
                  </div>
                </div>

                <div className="app-callout app-callout-tr">
                  <Star size={14} fill="currentColor" aria-hidden="true" />
                  <div>
                    <small>Experience</small>
                    <b>4.9 / 5.0 rated</b>
                  </div>
                </div>

                <div className="app-callout app-callout-bl">
                  <CalendarDays size={15} aria-hidden="true" />
                  <div>
                    <small>No tokens</small>
                    <b>Arrive on your slot</b>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Copy Column */}
            <div className="app-hero-copy">
              <div className="home-hero-eyebrow" style={{ marginBottom: 22 }}>
                <span className="hero-eyebrow-pill">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <span>Grooming, on the go</span>
                </span>
              </div>

              <h1 className="display-xl home-hero-title">
                Your next great look is one{' '}
                <em className="gold-shimmer">tap away.</em>
              </h1>

              <p className="home-hero-lead" style={{ marginBottom: 14 }}>
                Choose a salon, reserve a time, and arrive when your appointment is due.
                No queue tokens or serial-number waiting.
              </p>
              <p className="body-copy" style={{ maxWidth: 480, color: '#a8a397' }}>
                Discover salons, explore services and manage your bookings from wherever
                you are.
              </p>

              <div className="app-btn-row">
                <button
                  type="button"
                  className="btn btn-gold btn-hero-primary"
                  onClick={handleInstallPreview}
                >
                  <Smartphone size={16} aria-hidden="true" />
                  Install LUXTRIL <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <Link to="/explore" className="btn btn-outline">
                  Explore on LUXTRIL Web <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div
                className={`app-notice-bar${clicked ? ' active' : ''}`}
                role="status"
                aria-live="polite"
              >
                <Bell size={16} aria-hidden="true" />
                <span>{installNotice}</span>
              </div>

              <div className="app-secondary-links">
                <a
                  href={`mailto:${BRAND.contacts.officialEmail}?subject=Notify%20me%20about%20the%20LUXTRIL%20app`}
                  className="text-link"
                >
                  App launch — get notified <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <Link to="/our-vision" className="text-link">
                  Already exploring? See where we&apos;re live{' '}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <p className="fine-note" style={{ marginTop: 26 }}>
                <span className="fine-note-dot" aria-hidden="true" />
                Mobile app availability to be announced. {BRAND.taglineSentence}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inside the App Highlights */}
      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Inside LUXTRIL</span>
              <h2 className="display-lg">
                Designed around <em>your chair.</em>
              </h2>
            </div>
            <p className="section-head-note">
              Built to make every local salon visit clear, calm and right on schedule.
            </p>
          </div>

          <div className="app-highlights-grid">
            {APP_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article className="app-highlight-card" key={item.num}>
                  <div className="app-highlight-top">
                    <span className="app-highlight-num">{item.num}</span>
                    <span className="service-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Launch Notification CTA */}
      <section className="section-pad">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">App launch preview</span>
              <h2 className="display-lg">
                Be first to <em>book on mobile.</em>
              </h2>
              <p>
                Explore neighbourhood salons on LUXTRIL Web today, or send a quick note
                to be notified when the mobile app launches.
              </p>
            </div>
            <div className="final-cta-actions">
              <a
                href={`mailto:${BRAND.contacts.officialEmail}?subject=Notify%20me%20about%20the%20LUXTRIL%20app`}
                className="btn btn-gold btn-hero-primary"
              >
                Get notified <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link to="/explore" className="btn btn-outline">
                Explore salons <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
