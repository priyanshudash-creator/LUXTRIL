import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  HelpCircle,
  Search,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import FaqAccordion from '../components/FaqAccordion';
import {
  BOOKING_FAQS,
  BOOKING_INFO_BLOCKS,
  OWNER_FAQS,
} from '../data/luxtrilData';

const INFO_ICONS = {
  calendar: CalendarDays,
  card: CreditCard,
  help: HelpCircle,
};

export default function FaqPage() {
  const [query, setQuery] = useState('');

  const filteredBooking = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BOOKING_FAQS;
    return BOOKING_FAQS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredOwner = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return OWNER_FAQS;
    return OWNER_FAQS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <PageMeta
        title="Help & support · LUXTRIL"
        description="Answers about booking a specific time, service selection, barber selection, payments, cancellations, and bringing neighbourhood salons online."
        path="/faq"
      />

      <section className="page-hero">
        <div className="container">
          <div style={{ maxWidth: 760 }}>
            <span className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              We&apos;re here to help
            </span>
            <h1 className="display-xl">
              A little help goes a <em>long way.</em>
            </h1>
            <p className="lead-copy">
              Answers about booking a specific time, arriving for your chair, and
              bringing more neighbourhood salons online.
            </p>

            <label className="faq-search-wrap" aria-label="Search frequently asked questions">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search booking, payments, cancellations, salon listing…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
        </div>
      </section>

      {/* Jump Cards */}
      <section style={{ paddingBlock: '56px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="help-jump-grid">
            <a href="#booking-help" className="help-jump-card">
              <span>01</span>
              <h3>Booking &amp; visits</h3>
              <p>Choosing services, times and what to expect.</p>
            </a>
            <a href="#salon-help" className="help-jump-card">
              <span>02</span>
              <h3>Salon owners</h3>
              <p>Listing your salon and getting started.</p>
            </a>
            <Link to="/contact" className="help-jump-card">
              <span>03</span>
              <h3>Contact us</h3>
              <p>Tell us what you need a hand with.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Booking FAQs */}
      <section className="section-pad" id="booking-help">
        <div className="container">
          <div className="faq-split-layout">
            <div>
              <span className="eyebrow">Need a hand?</span>
              <h2 className="display-lg" style={{ marginTop: 14, marginBottom: 16 }}>
                Good to <em>know.</em>
              </h2>
              <p className="body-copy">
                Quick answers about booking, service selection, barber selection,
                payments and cancellations.
              </p>
              <Link to="/contact" className="text-link" style={{ marginTop: 14 }}>
                Visit Contact &amp; Support <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div>
              {filteredBooking.length > 0 ? (
                <FaqAccordion items={filteredBooking} defaultOpenIndex={0} />
              ) : (
                <div className="empty-state-box">
                  No booking questions match &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Salon Owner FAQs */}
      <section className="section-pad surface-secondary" id="salon-help">
        <div className="container">
          <div className="faq-split-layout">
            <div>
              <span className="eyebrow">Salon registration</span>
              <h2 className="display-lg" style={{ marginTop: 14, marginBottom: 16 }}>
                Owner <em>questions.</em>
              </h2>
              <p className="body-copy">
                Everything you need to know about registering your neighbourhood salon on
                LUXTRIL.
              </p>
              <Link to="/for-salons#connect" className="text-link" style={{ marginTop: 14 }}>
                Bring my salon online <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div>
              {filteredOwner.length > 0 ? (
                <FaqAccordion items={filteredOwner} defaultOpenIndex={-1} />
              ) : (
                <div className="empty-state-box">
                  No salon owner questions match &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Information Blocks */}
      <section className="section-pad">
        <div className="container">
          <div className="booking-info-grid">
            {BOOKING_INFO_BLOCKS.map((block) => {
              const Icon = INFO_ICONS[block.iconKey] || HelpCircle;
              return (
                <div className="booking-info-card" key={block.title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{block.title}</h3>
                  <p>{block.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="section-pad surface-secondary">
        <div className="container">
          <div className="final-cta-band">
            <div>
              <span className="eyebrow">Still have a question?</span>
              <h2 className="display-lg">
                Tell us what&apos;s on <em>your mind.</em>
              </h2>
              <p>Reach out to our team directly via the Contact &amp; Support page.</p>
            </div>
            <div className="final-cta-actions">
              <Link to="/contact" className="btn btn-gold">
                Contact support <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
