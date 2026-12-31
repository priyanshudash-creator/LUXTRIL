import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Tilt3D from '../components/Tilt3D';
import { BRAND, HOW_IT_WORKS_STEPS, NO_SURPRISES } from '../data/luxtrilData';

export default function HowItWorksPage() {
  return (
    <>
      <PageMeta
        title="How it works · LUXTRIL"
        description="Book a local salon, choose your service and pick a time. Arrive for your turn—no waiting around for a serial number."
        path="/how-it-works"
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
                <span>A good visit, without the wait</span>
              </span>
              <h1 className="display-xl" style={{ marginTop: 6 }}>
                A familiar chair.
                <br />
                <em className="gold-shimmer">A simpler way there.</em>
              </h1>
              <p className="lead-copy">
                Book a local salon, choose your service and pick a time. Arrive for your
                turn—no waiting around for a serial number.
              </p>
              <div className="page-hero-actions">
                <Link to="/our-vision" className="btn btn-gold btn-hero-primary">
                  See where we&apos;re live <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="hero-media-enhanced">
              <div className="home-portrait-glow" aria-hidden="true" />
              <Tilt3D className="explore-portrait-tilt" maxTilt={5.5} perspective={1150}>
                <div className="story-3d-backplate explore-3d-backplate" aria-hidden="true" />
                <div className="page-hero-media">
                  <img
                    src={BRAND.images.localBarberIllustrated}
                    alt="Illustrated neighborhood barbershop from the supplied LUXTRIL design"
                    style={{ objectPosition: 'center 46%' }}
                  />
                </div>
                <div className="hero-feature-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>3 easy steps</small>
                    <b>Skip the serial number</b>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-tr" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Three easy steps</span>
              <h2 className="display-lg">
                Your next visit, <em className="gold-shimmer">on your time.</em>
              </h2>
            </div>
            <p className="section-head-note">
              Your next salon visit, without the back-and-forth.
            </p>
          </div>

          <div className="steps-three-grid">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div className="step-card" key={step.num}>
                <span className="step-card-num">{step.num}</span>
                <div className="step-divider" aria-hidden="true" />
                <h3>{step.altTitle}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad lux-glow-section-alt">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">No surprises</span>
              <h2 className="display-lg">
                Know before <em className="gold-shimmer">you go.</em>
              </h2>
            </div>
            <p className="section-head-note">
              A booking should feel straightforward. Review the service, price, salon
              details and cancellation terms before you confirm. Any deposit or payment
              terms are shown by the salon.
            </p>
          </div>

          <div className="six-grid">
            {NO_SURPRISES.map((item) => (
              <article className="editorial-feature-card" key={item.num}>
                <span className="home-service-num" style={{ display: 'block', marginBottom: 14 }}>
                  {item.num}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 36 }}>
            <Link to="/faq" className="text-link">
              More booking questions <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Ready when you are</span>
              <h2 className="display-lg">
                Your neighbourhood is <em>waiting.</em>
              </h2>
            </div>
            <div className="final-cta-actions">
              <Link to="/app" className="btn btn-gold">
                Install now <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/our-vision" className="btn btn-outline">
                See our vision <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
