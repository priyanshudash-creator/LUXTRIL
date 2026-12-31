import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Scissors,
  Sparkles,
  UserRound,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Tilt3D from '../components/Tilt3D';
import { BRAND, SALONS, SERVICE_GROUPS } from '../data/luxtrilData';
import { useBooking } from '../context/BookingContext';

const ICONS = {
  scissors: Scissors,
  user: UserRound,
  sparkles: Sparkles,
  heart: Heart,
};

const TABS = [
  { key: 'All', label: 'All services' },
  { key: 'Haircut', label: 'Haircut' },
  { key: 'Beard', label: 'Beard' },
  { key: 'Styling', label: 'Styling' },
  { key: 'Grooming', label: 'Grooming' },
];

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('category') || 'All';
  const { openBooking } = useBooking();

  const visibleGroups = useMemo(() => {
    if (activeTab === 'All') return SERVICE_GROUPS;
    return SERVICE_GROUPS.filter(
      (g) => g.filterKey.toLowerCase() === activeTab.toLowerCase()
    );
  }, [activeTab]);

  const totalServices = useMemo(
    () => SERVICE_GROUPS.reduce((sum, g) => sum + g.services.length, 0),
    []
  );

  const handleTab = (tabKey) => {
    if (tabKey === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: tabKey });
    }
  };

  return (
    <>
      <PageMeta
        title="Services · LUXTRIL"
        description="Explore haircut services, beard care, hair styling and everyday grooming with transparent example INR prices on LUXTRIL."
        path="/services"
      />

      {/* Luxury Smoked-Gold Hero */}
      <section className="page-hero services-page-hero">
        <div className="explore-hero-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="page-hero-grid" style={{ alignItems: 'center' }}>
            <div>
              <span className="hero-eyebrow-pill" style={{ marginBottom: 20 }}>
                <span className="live-beacon" aria-hidden="true">
                  <span className="live-beacon-ring" />
                  <span className="live-beacon-core" />
                </span>
                <span>The right service for every you</span>
              </span>

              <h1 className="display-xl" style={{ marginTop: 6 }}>
                Make time for <em className="gold-shimmer">yourself.</em>
              </h1>

              <p className="lead-copy">
                From a quick clean-up to a complete refresh, find the service that fits
                your day.
              </p>

              <div className="services-hero-stats">
                <div className="services-mini-stat">
                  <strong>0{SERVICE_GROUPS.length}</strong>
                  <span>Categories</span>
                </div>
                <div className="services-mini-stat">
                  <strong>{totalServices}</strong>
                  <span>Services</span>
                </div>
                <div className="services-mini-stat">
                  <strong>₹49</strong>
                  <span>Starts from</span>
                </div>
              </div>
            </div>

            <div className="hero-media-enhanced">
              <div className="home-portrait-glow" aria-hidden="true" />
              <Tilt3D className="explore-portrait-tilt" maxTilt={5.5} perspective={1150}>
                <div className="story-3d-backplate explore-3d-backplate" aria-hidden="true" />
                <div className="page-hero-media">
                  <img
                    src={BRAND.images.localBarberPhoto}
                    alt="Contemporary barbershop haircut in progress"
                  />
                </div>
                <div className="hero-feature-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Transparent menu</small>
                    <b>Sample INR pricing</b>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Dock + Atelier Menu Cards */}
      <section className="section-pad services-menu-section">
        <div className="services-menu-bg" aria-hidden="true">
          <div className="explore-results-ambient" />
          <div className="services-menu-arc" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="services-filter-bar">
            <div className="services-filter-dock" role="tablist" aria-label="Service categories">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  className={`services-dock-tab${activeTab === tab.key ? ' active' : ''}`}
                  onClick={() => handleTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="explore-count-pill">
              Showing {visibleGroups.length}{' '}
              {visibleGroups.length === 1 ? 'category' : 'categories'}
            </span>
          </div>

          <div
            className={`services-editorial-grid${
              visibleGroups.length === 1 ? ' single-col' : ''
            }`}
          >
            {visibleGroups.map((group) => {
              const Icon = ICONS[group.iconKey] || Scissors;
              const numIndex =
                SERVICE_GROUPS.findIndex((g) => g.id === group.id) + 1;

              return (
                <article className="service-menu-card" key={group.id}>
                  <div className="service-menu-glow" aria-hidden="true" />

                  <div className="service-menu-header">
                    <div className="service-menu-header-left">
                      <div className="service-menu-top-row">
                        <span className="service-icon-box" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <span className="service-menu-num">0{numIndex}</span>
                        <span className="home-service-count">
                          {group.services.length} services
                        </span>
                      </div>
                      <h2>{group.title}</h2>
                      <p className="service-menu-sub">{group.sub}</p>
                    </div>

                    <div className="service-menu-thumb">
                      <img src={group.thumb} alt={group.title} loading="lazy" />
                    </div>
                  </div>

                  <div className="service-price-list">
                    {group.services.map((svc) => (
                      <button
                        type="button"
                        key={svc.name}
                        className="service-price-row"
                        onClick={() => openBooking(SALONS[0], svc.name)}
                      >
                        <span className="service-row-name">{svc.name}</span>
                        <span className="service-row-leader" aria-hidden="true" />
                        <b className="service-row-price">{svc.price}</b>
                        <span className="service-row-book" aria-hidden="true">
                          Book <ArrowUpRight size={12} />
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="service-menu-footer">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openBooking(SALONS[0], group.services[0].name)}
                    >
                      Explore services <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <span className="service-menu-hint">Tap any service to book</span>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="fine-note" style={{ marginTop: 28 }}>
            <span className="fine-note-dot" aria-hidden="true" />
            Services and INR prices shown are illustrative preview examples. Final prices
            vary by salon.
          </p>
        </div>
      </section>

      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Coming next</span>
              <h2 className="display-md">
                Beauty parlour &amp; <em>unisex salon</em> services.
              </h2>
              <p>
                LUXTRIL starts with barbering and grooming. Explore our roadmap to see
                what is launching next across Odisha and India.
              </p>
            </div>
            <div className="final-cta-actions">
              <Link to="/our-vision" className="btn btn-gold">
                See our vision <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/explore" className="btn btn-outline">
                Find a salon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
