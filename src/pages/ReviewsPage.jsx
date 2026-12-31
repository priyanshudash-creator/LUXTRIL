import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import {
  LIVE_CUSTOMER_REVIEWS,
  PARTNER_REVIEWS,
  PROTO_CUSTOMER_REVIEWS,
} from '../data/luxtrilData';

const ALL_REVIEWS = [
  ...LIVE_CUSTOMER_REVIEWS,
  ...PROTO_CUSTOMER_REVIEWS,
  ...PARTNER_REVIEWS,
];

export default function ReviewsPage() {
  const [filter, setFilter] = useState('all');

  const visibleReviews = useMemo(() => {
    if (filter === 'all') return ALL_REVIEWS;
    return ALL_REVIEWS.filter((r) => r.group === filter);
  }, [filter]);

  return (
    <>
      <PageMeta
        title="Reviews · LUXTRIL"
        description="Read illustrative customer and partner testimonials from the LUXTRIL Bhubaneswar preview community."
        path="/reviews"
      />

      <section className="page-hero">
        <div className="container">
          <div className="page-hero-grid" style={{ alignItems: 'center' }}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                The LUXTRIL community
              </span>
              <h1 className="display-xl">
                Good words from
                <br />
                <em>good people.</em>
              </h1>
              <p className="lead-copy">
                Every great visit deserves a great review. Explore feedback from early
                customers and neighbourhood salon partners.
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div className="reviews-hero-summary">
                <span className="reviews-hero-num">4.9</span>
                <div className="reviews-hero-meta">
                  <span className="stars-gold" aria-label="4.9 out of 5 stars">
                    ★★★★★
                  </span>
                  <b>Loved by early customers</b>
                  <small>Average experience rating</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="filter-tabs" role="tablist" aria-label="Filter reviews">
            {[
              { id: 'all', label: `All (${ALL_REVIEWS.length})` },
              {
                id: 'customer',
                label: `Customers (${LIVE_CUSTOMER_REVIEWS.length + PROTO_CUSTOMER_REVIEWS.length})`,
              },
              { id: 'partner', label: `Salon partners (${PARTNER_REVIEWS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-tab${filter === tab.id ? ' active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="reviews-preview-grid">
            {visibleReviews.map((review, idx) => (
              <article className="review-card" key={`${review.name}-${idx}`}>
                <div className="review-card-glow" aria-hidden="true" />
                <div>
                  <div className="review-card-top">
                    <span className="stars-gold" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                    <span className="review-rating-pill">
                      {review.rating} ·{' '}
                      {review.group === 'partner' ? 'Partner' : 'Customer'}
                    </span>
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
                    Preview
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="fine-note">
            <span className="fine-note-dot" aria-hidden="true" />
            Sample testimonials and illustrative quotes for website preview. Replace with
            verified customer feedback before launch.
          </p>
        </div>
      </section>

      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Experience LUXTRIL</span>
              <h2 className="display-lg">
                Ready to book your <em>chair?</em>
              </h2>
            </div>
            <div className="final-cta-actions">
              <Link to="/explore" className="btn btn-gold">
                Explore salons <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/for-salons" className="btn btn-outline">
                Partner your salon
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
