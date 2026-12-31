import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import SalonCard from '../components/SalonCard';
import Tilt3D from '../components/Tilt3D';
import GoldSelect from '../components/GoldSelect';
import { AREAS, BRAND, SALONS } from '../data/luxtrilData';
import { useBooking } from '../context/BookingContext';

export default function ExplorePage() {
  const [area, setArea] = useState('Bhubaneswar');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { favourites } = useBooking();

  const hasActiveFilter =
    area !== 'Bhubaneswar' || search.trim() !== '' || statusFilter !== 'All';

  const filteredSalons = useMemo(() => {
    return SALONS.filter((salon) => {
      const matchesArea =
        area === 'Bhubaneswar' || salon.area.toLowerCase() === area.toLowerCase();
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        `${salon.name} ${salon.area} ${salon.tags.join(' ')}`
          .toLowerCase()
          .includes(query);
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Saved'
          ? favourites.includes(salon.id)
          : salon.status.toLowerCase().includes(statusFilter.toLowerCase()));
      return matchesArea && matchesSearch && matchesStatus;
    });
  }, [area, search, statusFilter, favourites]);

  const resetFilters = () => {
    setArea('Bhubaneswar');
    setSearch('');
    setStatusFilter('All');
  };

  const scrollToResults = () => {
    document
      .getElementById('salon-results')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageMeta
        title="Explore Salons · LUXTRIL"
        description="Find nearby salons in Bhubaneswar, compare services and ratings, check availability, and reserve your chair."
        path="/explore"
      />

      <section className="page-hero explore-page-hero">
        <div className="explore-hero-ambient" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="page-hero-grid" style={{ alignItems: 'center' }}>
            <div>
              <span className="hero-eyebrow-pill" style={{ marginBottom: 20 }}>
                <span className="live-beacon" aria-hidden="true">
                  <span className="live-beacon-ring" />
                  <span className="live-beacon-core" />
                </span>
                <span>Your neighbourhood, your style</span>
              </span>

              <h1 className="display-xl" style={{ marginTop: 6 }}>
                Find your <em className="gold-shimmer">perfect salon.</em>
              </h1>

              <p className="lead-copy">
                Great grooming is closer than you think. Discover trusted neighbourhood
                salons across Bhubaneswar, compare ratings and reserve a chair.
              </p>

              <div className="explore-area-pills" role="group" aria-label="Filter by neighbourhood">
                {AREAS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`explore-area-pill${area === opt ? ' active' : ''}`}
                    onClick={() => {
                      setArea(opt);
                      scrollToResults();
                    }}
                  >
                    {opt === 'Bhubaneswar' ? 'All areas' : opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-media-enhanced explore-3d-media">
              <div className="home-portrait-glow" aria-hidden="true" />
              <Tilt3D className="explore-portrait-tilt" maxTilt={5.5} perspective={1150}>
                <div className="story-3d-backplate explore-3d-backplate" aria-hidden="true" />
                <div className="page-hero-media">
                  <img
                    src={BRAND.images.salonClassic}
                    alt="Neighbourhood salon interior ready for appointments"
                  />
                </div>
                <div className="hero-feature-chip tilt-layer-high">
                  <span className="live-beacon" aria-hidden="true">
                    <span className="live-beacon-ring" />
                    <span className="live-beacon-core" />
                  </span>
                  <div>
                    <small>Live · Bhubaneswar</small>
                    <b>{SALONS.length} sample salons · 4.9 ★</b>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </section>

      <section className="explore-results-section" style={{ paddingBottom: 'var(--section-space)' }}>
        <div className="explore-results-bg" aria-hidden="true">
          <div className="explore-results-ambient" />
          <div className="explore-results-arc" />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <form
            className="explore-search-bar"
            onSubmit={(e) => {
              e.preventDefault();
              scrollToResults();
            }}
            role="search"
            aria-label="Search neighbourhood salons"
          >
            <div className="explore-field">
              <span className="explore-field-icon" aria-hidden="true">
                <MapPin size={17} />
              </span>
              <div className="explore-field-inner">
                <small>Your location</small>
                <GoldSelect
                  id="explore-location"
                  variant="bare"
                  ariaLabel="Your location"
                  value={area}
                  onChange={setArea}
                  options={AREAS}
                />
              </div>
            </div>

            <label className="explore-field">
              <span className="explore-field-icon" aria-hidden="true">
                <Search size={17} />
              </span>
              <span className="explore-field-inner">
                <small>Search salon or area</small>
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Try 'Patia' or salon name"
                />
              </span>
            </label>

            <div className="explore-field">
              <span className="explore-field-icon" aria-hidden="true">
                <SlidersHorizontal size={16} />
              </span>
              <div className="explore-field-inner">
                <small>Availability</small>
                <GoldSelect
                  id="explore-availability"
                  variant="bare"
                  ariaLabel="Availability filter"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[
                    { value: 'All', label: 'All salons' },
                    { value: 'Available now', label: 'Available now' },
                    { value: 'Available today', label: 'Available today' },
                    { value: 'Few slots', label: 'Few slots left' },
                    { value: 'Saved', label: `Saved (${favourites.length})` },
                  ]}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-gold explore-search-submit">
              Search salons <ArrowRight size={15} aria-hidden="true" />
            </button>
          </form>

          {hasActiveFilter && (
            <div className="explore-active-filters" aria-live="polite">
              {area !== 'Bhubaneswar' && (
                <span className="explore-filter-tag">Area: {area}</span>
              )}
              {search.trim() !== '' && (
                <span className="explore-filter-tag">Search: &ldquo;{search}&rdquo;</span>
              )}
              {statusFilter !== 'All' && (
                <span className="explore-filter-tag">Status: {statusFilter}</span>
              )}
              <button
                type="button"
                className="explore-clear-btn"
                onClick={resetFilters}
              >
                <X size={13} aria-hidden="true" /> Clear filters
              </button>
            </div>
          )}

          <div id="salon-results" style={{ paddingTop: 64 }}>
            <div className="section-head">
              <div>
                <span className="eyebrow">Good grooming, right around the corner</span>
                <h2 className="display-md" style={{ marginTop: 12 }}>
                  Salons near <em>{area}.</em>
                </h2>
              </div>
              <span className="explore-count-pill">
                Showing {filteredSalons.length} of {SALONS.length} sample listings
              </span>
            </div>

            <div className="salon-grid">
              {filteredSalons.length > 0 ? (
                filteredSalons.map((salon) => <SalonCard key={salon.id} salon={salon} />)
              ) : (
                <div className="empty-state-box">
                  <p style={{ marginBottom: 18 }}>
                    No matching salons in this demo. Try another area or search term.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={resetFilters}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            <p className="fine-note">
              <span className="fine-note-dot" aria-hidden="true" />
              Availability and salon listings shown here are sample demo data, not live
              booking inventory.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Bhubaneswar, this one&apos;s for you</span>
              <h2 className="display-lg">
                Support local. <em>Look exceptional.</em>
              </h2>
              <p>
                Discover independent salons and talented professionals in your
                neighbourhood.
              </p>
            </div>
            <div className="final-cta-actions">
              <Link to="/services" className="btn btn-gold">
                Explore services <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/for-salons" className="btn btn-outline">
                List your salon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
