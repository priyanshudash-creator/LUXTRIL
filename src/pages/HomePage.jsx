import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Scissors,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Tilt3D from '../components/Tilt3D';
import { BRAND, LIVE_CUSTOMER_REVIEWS } from '../data/luxtrilData';

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="LUXTRIL — Book your chair. Skip the wait."
        description="Book an appointment at your neighbourhood salon in Bhubaneswar. Choose a service and time, then arrive when your chair is ready—no waiting around for a serial number."
        path="/"
      />

      {/* Editorial Hero with 3D Perspective Stage */}
      <section className="home-hero">
        <div className="hero-3d-bg" aria-hidden="true">
          <div className="hero-3d-floor" />
          <div className="hero-3d-orb hero-3d-orb-left" />
          <div className="hero-3d-orb hero-3d-orb-right" />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-hero-grid">
            <div className="home-hero-copy">
              <div className="home-hero-eyebrow">
                <span className="hero-eyebrow-pill">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <span>Made for Bhubaneswar&apos;s neighbourhood salons</span>
                </span>
              </div>

              <h1 className="display-xl home-hero-title">
                Book your chair.
                <br />
                <em className="gold-shimmer">Skip the wait.</em>
              </h1>

              <p className="home-hero-lead">
                Choose a neighbourhood salon, pick a service and a time, then arrive when
                your chair is ready. No waiting around for a serial number—just good hair,
                on your schedule.
              </p>

              <div className="home-hero-actions">
                <Link to="/explore" className="btn btn-gold btn-hero-primary">
                  Explore nearby salons <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/how-it-works" className="btn btn-outline">
                  How it works <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div className="home-hero-strip">
                <MapPin size={14} aria-hidden="true" />
                <span>
                  Bhubaneswar <i aria-hidden="true">•</i> Haircuts{' '}
                  <i aria-hidden="true">•</i> Beard care <i aria-hidden="true">•</i>{' '}
                  Styling <i aria-hidden="true">•</i> Everyday grooming
                </span>
              </div>

              <div className="hero-index-bar" aria-hidden="true">
                <span className="hero-index-num">01 / 04</span>
                <span className="hero-index-line" />
                <span>DISCOVER · BOOK · ARRIVE</span>
              </div>
            </div>

            <div className="home-hero-visual">
              <div className="home-portrait-glow" aria-hidden="true" />
              <div className="home-portrait-ring" aria-hidden="true" />

              <Tilt3D className="hero-portrait-tilt" maxTilt={5} perspective={1250}>
                <div className="hero-3d-backplate" aria-hidden="true" />
                <div className="home-portrait-frame">
                  <img
                    src={BRAND.images.heroBarberPhoto}
                    alt="Barber carefully styling a client's haircut in a classic neighbourhood barbershop"
                    className="home-hero-photo"
                  />
                </div>

                <div className="home-hero-meta-cards">
                  <div className="home-float-card home-float-availability tilt-layer-high">
                    <span className="live-beacon" aria-hidden="true">
                      <span className="live-beacon-ring" />
                      <span className="live-beacon-core" />
                    </span>
                    <div className="float-card-copy">
                      <span className="float-live-label">Live · Today</span>
                      <b>Chairs available</b>
                      <small>Near Saheed Nagar</small>
                    </div>
                    <div className="float-count-wrap">
                      <strong>06</strong>
                    </div>
                  </div>

                  <div className="home-float-card home-float-caption tilt-layer-high">
                    <div className="float-rating-row">
                      <span className="stars-gold" aria-label="4.9 out of 5 rating">
                        ★★★★★
                      </span>
                      <span className="float-rating-badge">4.9</span>
                    </div>
                    <b>Good hair days start here.</b>
                    <small>4.9 average experience</small>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      {/* Short Introduction to Luxtril */}
      <section className="section-pad surface-secondary home-intro-section">
        <div className="home-intro-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="home-intro-grid">
            <div className="home-intro-left">
              <span className="hero-eyebrow-pill">
                <span className="eyebrow-line" aria-hidden="true" />
                <span>The new way to groom</span>
              </span>
              <h2 className="display-lg" style={{ marginTop: 20, marginBottom: 20 }}>
                Your routine.
                <br />
                <em className="gold-shimmer">Reimagined.</em>
              </h2>
              <span className="home-intro-signature">
                <MapPin size={13} aria-hidden="true" />
                Good hair. Local heart.
              </span>
            </div>

            <div className="home-intro-right">
              <p className="home-intro-lead">
                Less waiting around. More time feeling your best. LUXTRIL brings local
                grooming discovery and booking into one simple experience—starting in
                Bhubaneswar and growing one local chair at a time.
              </p>

              <div className="home-intro-stats">
                <div className="home-stat-card">
                  <span className="home-stat-top">
                    <span className="stars-gold" aria-hidden="true">
                      ★★★★★
                    </span>
                  </span>
                  <span className="home-stat-num">4.9</span>
                  <span className="home-stat-label">Average experience</span>
                </div>

                <div className="home-stat-card">
                  <span className="home-stat-top">
                    <span className="home-stat-icon" aria-hidden="true">
                      <Scissors size={14} />
                    </span>
                  </span>
                  <span className="home-stat-num">04</span>
                  <span className="home-stat-label">Service categories</span>
                </div>

                <div className="home-stat-card home-stat-card-live">
                  <span className="home-stat-top">
                    <span className="live-beacon" aria-hidden="true">
                      <span className="live-beacon-ring" />
                      <span className="live-beacon-core" />
                    </span>
                  </span>
                  <span className="home-stat-num">Live</span>
                  <span className="home-stat-label">In Bhubaneswar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Introduction Teaser */}
      <section className="section-pad home-story-section">
        <div className="home-story-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="editorial-split">
            <div className="story-3d-wrap">
              <Tilt3D className="story-portrait-tilt" maxTilt={5.5} perspective={1150}>
                <div className="story-3d-backplate" aria-hidden="true" />
                <div className="editorial-split-media portrait story-3d-frame">
                  <img
                    src={BRAND.images.heroEditorial}
                    alt="Professional grooming tools and barber station in dark lighting"
                    loading="lazy"
                  />
                </div>
                <div className="story-3d-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Local craft</small>
                    <b>Bhubaneswar heritage</b>
                  </div>
                </div>
              </Tilt3D>
            </div>

            <div className="editorial-split-copy">
              <span className="eyebrow">Built for the places we know</span>
              <h2 className="display-lg">
                Some things deserve to <em>stay local.</em>
              </h2>
              <p>
                The barber who remembers your usual. The salon down the lane. The chair
                you&apos;ve grown up in. We&apos;re here to bring these everyday places
                online—not change what makes them special.
              </p>
              <div className="editorial-split-subline">
                A new way to book. The same warm welcome.
              </div>
              <Link to="/about" className="text-link">
                Get to know our story <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <div className="dedicated-links-row">
                <Link to="/for-salons" className="text-link">
                  For salon owners <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/our-vision" className="text-link">
                  Our vision <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/faq" className="text-link">
                  Help Centre <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rating & Testimonial Highlights */}
      <section className="section-pad surface-secondary home-reviews-section">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">The LUXTRIL community</span>
              <h2 className="display-lg">
                Good words from <em>good people.</em>
              </h2>
            </div>
            <Link to="/reviews" className="text-link">
              Read all reviews <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="reviews-preview-grid">
            {LIVE_CUSTOMER_REVIEWS.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="review-card-glow" aria-hidden="true" />
                <div>
                  <div className="review-card-top">
                    <span className="stars-gold" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                    <span className="review-rating-pill">{review.rating}</span>
                  </div>
                  <p className="review-quote">{review.quote}</p>
                </div>
                <div className="review-author">
                  <span className="review-avatar">
                    <img src={review.avatar} alt={review.name} />
                  </span>
                  <div className="review-author-info">
                    <b>{review.name}</b>
                    <small>{review.location}</small>
                  </div>
                  <span className="review-verified-pill">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    Preview
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="fine-note">
            <span className="fine-note-dot" aria-hidden="true" />
            Illustrative reviews for this preview.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-pad">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Make a little time for yourself</span>
              <h2 className="display-lg">
                Your next fresh start is <em>local.</em>
              </h2>
              <p>A haircut, a familiar face, a time that works for you.</p>
            </div>
            <div className="final-cta-actions">
              <Link to="/app" className="btn btn-gold">
                Install now <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/for-salons" className="btn btn-outline">
                List your salon <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
