import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import {
  GmailBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
  WhatsAppBrandIcon,
  XBrandIcon,
} from './SocialIcons';
import { BRAND } from '../data/luxtrilData';

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-backdrop" aria-hidden="true" />
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="brand-lockup footer-brand-lockup" aria-label="LUXTRIL home">
              <img
                src={BRAND.logo}
                alt="LUXTRIL logo"
                className="brand-logo-img footer-logo-img"
                width="46"
                height="46"
              />
              <span className="brand-text">
                <span className="brand-wordmark">{BRAND.name}</span>
                <span className="brand-sub">{BRAND.tagline}</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              {BRAND.taglineSentence} Bringing neighbourhood salons online, one familiar chair
              at a time.
            </p>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-location-pill"
            >
              <MapPin size={13} aria-hidden="true" />
              <span>{BRAND.locationLabel}</span>
            </a>
            <div className="footer-socials">
              <a
                href={BRAND.socials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-brand-ig"
                aria-label="LUXTRIL on Instagram"
                title="Instagram"
              >
                <InstagramBrandIcon />
              </a>
              <a
                href={BRAND.socials[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-brand-in"
                aria-label="LUXTRIL on LinkedIn"
                title="LinkedIn"
              >
                <LinkedInBrandIcon />
              </a>
              <a
                href={BRAND.socials[2].url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-brand-x"
                aria-label="LUXTRIL on X"
                title="X"
              >
                <XBrandIcon />
              </a>
              <a
                href={BRAND.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-brand-wa"
                aria-label="LUXTRIL on WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppBrandIcon />
              </a>
              <a
                href={`mailto:${BRAND.contacts.officialEmail}`}
                className="social-icon-btn social-brand-mail"
                aria-label="Email LUXTRIL"
                title="Email"
              >
                <GmailBrandIcon />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/explore">Find a salon</Link>
            <Link to="/services">Explore services</Link>
            <Link to="/how-it-works">How booking works</Link>
            <Link to="/our-vision">Our vision</Link>
          </div>

          <div className="footer-col">
            <h4>For Salons</h4>
            <Link to="/for-salons">List your salon</Link>
            <Link to="/for-salons#partner">How partnership works</Link>
            <Link to="/for-salons#connect">Talk to us</Link>
          </div>

          <div className="footer-col footer-col-company">
            <h4>Company</h4>
            <Link to="/about">Our story</Link>
            <Link to="/reviews">Reviews</Link>
            <Link to="/app">Install app</Link>
            <Link to="/privacy-policy">Privacy policy</Link>
          </div>

          <div className="footer-col footer-col-support">
            <h4>Support</h4>
            <Link to="/faq">FAQs &amp; Help Centre</Link>
            <Link to="/contact">Contact LUXTRIL</Link>
            <a
              href={`mailto:${BRAND.contacts.officialEmail}`}
              className="footer-contact-link"
            >
              <Mail size={13} aria-hidden="true" />
              <span>{BRAND.contacts.officialEmail}</span>
            </a>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <MapPin size={13} aria-hidden="true" />
              <span>{BRAND.locationLabel}</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">© 2025–2026 LUXTRIL · Made for the neighbourhood.</span>
          <span className="footer-disclaimer-pill">
            Concept preview · Illustrative salons, prices &amp; availability
          </span>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/faq">Help</Link>
            <button type="button" onClick={scrollTop} className="footer-top-btn">
              <span>Back to top</span>
              <span className="footer-top-icon" aria-hidden="true">
                <ArrowUp size={12} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
