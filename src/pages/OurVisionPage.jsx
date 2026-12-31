import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import IndiaCoverageMap from '../components/IndiaCoverageMap';
import Tilt3D from '../components/Tilt3D';
import {
  BRAND,
  COMING_NEXT_CATEGORIES,
  COMING_SOON_CITIES,
  ROADMAP_PHASES,
} from '../data/luxtrilData';

export default function OurVisionPage() {
  return (
    <>
      <PageMeta
        title="Our vision · LUXTRIL"
        description="LUXTRIL's vision for bringing neighbourhood salons online. See where we are live in India and the cities coming next."
        path="/our-vision"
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
                <span>Our vision</span>
              </span>
              <h1 className="display-xl" style={{ marginTop: 6 }}>
                Every local salon,{' '}
                <em className="gold-shimmer">ready when you are.</em>
              </h1>
              <p className="lead-copy">
                LUXTRIL exists to put neighbourhood salons online—so customers can choose
                a service, reserve a time, and arrive for their chair instead of waiting
                for a serial number.
              </p>

              <div className="services-hero-stats">
                <div className="services-mini-stat">
                  <strong>Live</strong>
                  <span>Bhubaneswar</span>
                </div>
                <div className="services-mini-stat">
                  <strong>09+</strong>
                  <span>Cities next</span>
                </div>
                <div className="services-mini-stat">
                  <strong>03</strong>
                  <span>Roadmap phases</span>
                </div>
              </div>

              <div className="page-hero-actions">
                <a href="#coverage" className="btn btn-gold btn-hero-primary">
                  Explore coverage map <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link to="/for-salons" className="btn btn-outline">
                  Bring my salon online <ArrowUpRight size={16} aria-hidden="true" />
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
                    alt="Heritage Bhubaneswar barbershop illustration with Odia temple spires at dusk"
                    style={{ objectPosition: 'center 46%' }}
                  />
                </div>
                <div className="hero-feature-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Odisha first</small>
                    <b>Growing across India</b>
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
          <div className="home-intro-grid">
            <div>
              <span className="eyebrow">What we are building</span>
              <h2 className="display-lg" style={{ marginTop: 14 }}>
                A better day at the <em className="gold-shimmer">salon.</em>
              </h2>
            </div>
            <div>
              <p className="home-intro-lead" style={{ marginBottom: 18 }}>
                For customers, that means a simpler appointment: find a trusted salon,
                see the service, choose a time, and walk in when it is time for you.
              </p>
              <p className="lead-copy">
                For salon owners, it means one clear online home for their services,
                timings and neighbourhood customers—without losing the personal welcome
                that makes a local salon special.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Are & India Map */}
      <section className="section-pad lux-glow-section-alt" id="coverage">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Where we are</span>
              <h2 className="display-lg">
                Rooted here. <em className="gold-shimmer">Going everywhere.</em>
              </h2>
            </div>
            <p className="section-head-note">
              Coverage is illustrative for this website preview. Live salon partners and
              appointment times will appear when the public service launches.
            </p>
          </div>

          <div className="vision-map-grid">
            <Tilt3D maxTilt={4} perspective={1250}>
              <IndiaCoverageMap />
            </Tilt3D>

            <div>
              <div className="vision-card live">
                <span className="live-pill" style={{ marginBottom: 12 }}>
                  <span className="live-dot" aria-hidden="true" />
                  Live now · Odisha
                </span>
                <h3 className="display-md" style={{ marginBottom: 10 }}>
                  Bhubaneswar
                </h3>
                <p className="body-copy">
                  Our first neighbourhood service area—haircuts, beard care and styling
                  from salons around the city.
                </p>
                <div className="tag-cloud">
                  {['Saheed Nagar', 'Unit-4', 'Old Town'].map((area) => (
                    <span className="lux-tag gold" key={area}>
                      <MapPin size={11} style={{ marginRight: 5 }} aria-hidden="true" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="vision-card">
                <span className="eyebrow" style={{ marginBottom: 12 }}>
                  Coming soon · 9 more locations across India
                </span>
                <h3 className="display-sm" style={{ marginBottom: 10 }}>
                  More neighbourhoods, next.
                </h3>
                <p className="body-copy">
                  We&apos;re growing one local chair at a time. These are the places on
                  our roadmap after Bhubaneswar.
                </p>
                <div className="tag-cloud">
                  {COMING_SOON_CITIES.map((city) => (
                    <span className="lux-tag" key={city}>
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Odisha First Roadmap */}
      <section className="section-pad lux-glow-section">
        <div className="lux-section-arc arc-bl" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Odisha first</span>
              <h2 className="display-lg">
                Our home state, <em className="gold-shimmer">one city at a time.</em>
              </h2>
            </div>
            <p className="section-head-note">
              We are building street by street across Odisha before expanding to the rest
              of India.
            </p>
          </div>

          <div className="steps-three-grid">
            {ROADMAP_PHASES.map((phase) => (
              <div
                className={`vision-card${phase.live ? ' live' : ''}`}
                key={phase.title}
                style={{ marginBottom: 0 }}
              >
                <div className="phase-year">{phase.year}</div>
                <h3 className="display-sm" style={{ marginBottom: 10 }}>
                  {phase.title}
                </h3>
                <p className="body-copy">{phase.body}</p>
                <div className="tag-cloud">
                  {phase.tags.map((tag) => (
                    <span
                      className={`lux-tag${tag.includes('live') ? ' gold' : ''}`}
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Next Categories */}
      <section className="section-pad lux-glow-section-alt">
        <div className="explore-results-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Coming next</span>
              <h2 className="display-lg">
                More ways to <em className="gold-shimmer">feel good.</em>
              </h2>
            </div>
            <p className="section-head-note">
              LUXTRIL starts with barbering and grooming. Next, we are adding the
              neighbourhood beauty and unisex salon experience.
            </p>
          </div>

          <div className="steps-three-grid">
            {COMING_NEXT_CATEGORIES.map((cat, idx) => {
              const Icon = [Sparkles, Users, Compass][idx] || Sparkles;
              return (
                <article className="editorial-feature-card coming-next-card" key={cat.title}>
                  <div className="coming-next-top">
                    <span className="service-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="coming-next-badge">{cat.badge}</span>
                  </div>
                  <div className="coming-next-head">
                    <h3>{cat.title}</h3>
                    <span className="coming-next-num">0{idx + 1}</span>
                  </div>
                  <ul className="category-list-clean">
                    {cat.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Growing with care</span>
              <h2 className="display-lg">
                Good hair. <em>Everywhere.</em>
              </h2>
              <p>
                We are starting in Bhubaneswar because the best service begins close to
                home. As more local salons join, LUXTRIL will make each area easier to
                discover and simpler to book.
              </p>
            </div>
            <div className="final-cta-actions">
              <Link to="/app" className="btn btn-gold">
                Install now <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/for-salons" className="btn btn-outline">
                Bring my salon online <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
