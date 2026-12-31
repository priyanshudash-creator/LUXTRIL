import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Heart,
  MapPin,
  Scissors,
  Store,
  UserRound,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Tilt3D from '../components/Tilt3D';
import { BRAND, PROFILE_FEATURES } from '../data/luxtrilData';

const PROFILE_ICONS = {
  store: Store,
  scissors: Scissors,
  calendar: CalendarDays,
  user: UserRound,
};

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="Our story · LUXTRIL"
        description="LUXTRIL is built to bring every good local salon online—so booking a haircut is as simple as choosing a time and showing up when it's yours."
        path="/about"
      />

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
                <span>Good hair. Local heart.</span>
              </span>
              <h1 className="display-xl" style={{ marginTop: 6 }}>
                Some things deserve to <em className="gold-shimmer">stay local.</em>
              </h1>
              <p className="lead-copy">
                LUXTRIL is built to bring every good local salon online—so booking a
                haircut is as simple as choosing a time and showing up when it&apos;s
                yours.
              </p>
              <div className="page-hero-actions">
                <Link to="/our-vision" className="btn btn-gold btn-hero-primary">
                  See where we&apos;re live <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/explore" className="btn btn-outline">
                  Explore salons
                </Link>
              </div>
            </div>

            <div className="hero-media-enhanced">
              <div className="home-portrait-glow" aria-hidden="true" />
              <Tilt3D className="explore-portrait-tilt" maxTilt={5.5} perspective={1150}>
                <div className="story-3d-backplate explore-3d-backplate" aria-hidden="true" />
                <div className="page-hero-media">
                  <img
                    src={BRAND.images.salonClassic}
                    alt="Skilled barber working in a classic neighbourhood barbershop"
                    style={{ objectPosition: 'center 35%' }}
                  />
                </div>
                <div className="hero-feature-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Rooted locally</small>
                    <b>Bhubaneswar, Odisha</b>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-bl" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="editorial-split">
            <Tilt3D className="story-portrait-tilt" maxTilt={5} perspective={1150}>
              <div className="story-3d-backplate" aria-hidden="true" />
              <div className="editorial-split-media story-3d-frame">
                <img
                  src={BRAND.images.localBarberPhoto}
                  alt="Contemporary barbershop haircut in progress"
                />
              </div>
            </Tilt3D>

            <div className="editorial-split-copy">
              <span className="eyebrow">Built for the places we know</span>
              <h2 className="display-lg">
                A new way to book.
                <br />
                <em>The same warm welcome.</em>
              </h2>
              <p>
                We help salons keep their local character while customers avoid the
                familiar wait for a serial number. Choose a service, book a time, arrive
                for your chair.
              </p>
              <p>
                LUXTRIL brings discovery and booking into one simple place, with salons
                at the heart of the experience. We&apos;re starting with Bhubaneswar and
                growing one local chair at a time.
              </p>
              <Link to="/our-vision" className="text-link">
                See where we&apos;re live <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="section-pad lux-glow-section-alt">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Our promise</span>
              <h2 className="display-lg">
                Keep it human. <em>Keep it local.</em>
              </h2>
            </div>
          </div>

          <div className="about-promise-grid">
            <article className="editorial-feature-card">
              <Heart size={24} aria-hidden="true" />
              <h3>People first</h3>
              <p>
                Respect the relationships that make a local salon feel like yours.
              </p>
            </article>
            <article className="editorial-feature-card">
              <MapPin size={24} aria-hidden="true" />
              <h3>Rooted nearby</h3>
              <p>
                Help neighbours discover independent businesses around the corner.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Every Salon Has a Story */}
      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-tr" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">A closer look</span>
              <h2 className="display-lg">
                Every salon has a <em>story.</em>
              </h2>
            </div>
            <p className="section-head-note">
              A clear online profile helps you know what to expect before you arrive.
            </p>
          </div>

          <div className="profile-four-grid">
            {PROFILE_FEATURES.map((item) => {
              const Icon = PROFILE_ICONS[item.iconKey] || Store;
              return (
                <div className="profile-four-item" key={item.title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pre-footer CTA */}
      <section className="section-pad">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Come on in</span>
              <h2 className="display-lg">
                Find a chair that <em>feels like yours.</em>
              </h2>
            </div>
            <div className="final-cta-actions">
              <Link to="/our-vision" className="btn btn-gold">
                See our vision <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/how-it-works" className="btn btn-outline">
                How it works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
