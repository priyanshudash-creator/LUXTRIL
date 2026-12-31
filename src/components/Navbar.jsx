import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, MapPin, Menu, X } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import {
  GmailBrandIcon,
  InstagramBrandIcon,
  LinkedInBrandIcon,
  XBrandIcon,
} from './SocialIcons';
import ThemeToggle from './ThemeToggle';
import { BRAND } from '../data/luxtrilData';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true, num: '01', hint: 'Overview & highlights' },
  { label: 'Our Vision', to: '/our-vision', num: '02', hint: 'Where we are heading' },
  { label: 'How it works', to: '/how-it-works', num: '03', hint: 'How booking works' },
  { label: 'For Salons', to: '/for-salons', num: '04', hint: 'Bring your salon online' },
  { label: 'About', to: '/about', num: '05', hint: 'Our story & promise' },
  { label: 'Contact', to: '/contact', num: '06', hint: 'Support & Bhubaneswar map' },
];

const DRAWER_QUICK_LINKS = [
  { label: 'Explore Salons', to: '/explore' },
  { label: 'Services', to: '/services' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'FAQs', to: '/faq' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerTop, setDrawerTop] = useState(116);
  const headerRef = useRef(null);
  const { pathname } = useLocation();

  const updateDrawerTop = () => {
    if (headerRef.current) {
      const bottom = Math.max(
        0,
        Math.round(headerRef.current.getBoundingClientRect().bottom)
      );
      setDrawerTop(bottom);
    }
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      updateDrawerTop();
      document.body.style.overflow = 'hidden';
      window.addEventListener('resize', updateDrawerTop);
      window.addEventListener('scroll', updateDrawerTop, { passive: true });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('resize', updateDrawerTop);
      window.removeEventListener('scroll', updateDrawerTop);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span className="topline-live-badge">
            <span className="live-beacon" aria-hidden="true">
              <span className="live-beacon-ring" />
              <span className="live-beacon-core" />
            </span>
            <span className="topline-live-tag">Live</span>
            <span className="topline-live-text">Availability · In {BRAND.city}</span>
          </span>
          <span className="topline-location">
            <MapPin size={13} aria-hidden="true" />
            Serving <strong>{BRAND.city}, {BRAND.state}</strong>
          </span>
          <span className="topline-note">Find your next great look, close to you.</span>
        </div>
      </div>

      <header ref={headerRef} className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-lockup" aria-label="LUXTRIL home">
            <img
              src={BRAND.logo}
              alt="LUXTRIL logo"
              className="brand-logo-img"
              width="44"
              height="44"
            />
            <span className="brand-text">
              <span className="brand-wordmark">{BRAND.name}</span>
              <span className="brand-sub">{BRAND.tagline}</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <ThemeToggle />
            <Link to="/app" className="header-cta">
              <span className="header-cta-inner">
                <span className="header-cta-gem" aria-hidden="true" />
                <span className="header-cta-label">Install now</span>
                <span className="header-cta-badge" aria-hidden="true">
                  <ArrowUpRight className="header-cta-arrow header-cta-arrow-out" size={14} strokeWidth={2.4} />
                  <ArrowUpRight className="header-cta-arrow header-cta-arrow-in" size={14} strokeWidth={2.4} />
                </span>
              </span>
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => {
                if (!menuOpen) updateDrawerTop();
                setMenuOpen((open) => !open);
              }}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          style={{
            top: `${drawerTop}px`,
            height: `calc(100dvh - ${drawerTop}px)`,
            '--drawer-top': `${drawerTop}px`,
          }}
        >
          <div className="mobile-drawer-glow" aria-hidden="true" />

          <div className="mobile-drawer-meta">
            <span className="topline-live-badge">
              <span className="live-beacon" aria-hidden="true">
                <span className="live-beacon-ring" />
                <span className="live-beacon-core" />
              </span>
              <span className="topline-live-tag">Live</span>
              <span className="topline-live-text">In {BRAND.city}</span>
            </span>
            <span className="mobile-drawer-kicker">Navigation</span>
          </div>

          <nav className="mobile-drawer-list" aria-label="Mobile menu links">
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                style={{ '--item-index': idx }}
                className={({ isActive }) =>
                  `mobile-nav-row${isActive ? ' active' : ''}`
                }
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-nav-num">{item.num}</span>
                <span className="mobile-nav-copy">
                  <span className="mobile-nav-label">{item.label}</span>
                  <span className="mobile-nav-hint">{item.hint}</span>
                </span>
                <ArrowUpRight className="mobile-nav-arrow" size={18} aria-hidden="true" />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer-quick">
            {DRAWER_QUICK_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="mobile-quick-pill"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mobile-drawer-footer">
            <Link
              to="/explore"
              className="btn btn-gold btn-hero-primary"
              onClick={() => setMenuOpen(false)}
            >
              Find a salon <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/app"
              className="btn btn-outline"
              onClick={() => setMenuOpen(false)}
            >
              Install app <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <div className="mobile-drawer-connect">
              <a
                href={BRAND.contacts.whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-wa-link"
              >
                <span className="mobile-wa-dot" aria-hidden="true">
                  <WhatsAppIcon size={14} />
                </span>
                WhatsApp
              </a>
              <div className="mobile-drawer-socials">
                <a
                  href={BRAND.socials[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-brand-ig"
                  aria-label="Instagram"
                >
                  <InstagramBrandIcon />
                </a>
                <a
                  href={BRAND.socials[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-brand-in"
                  aria-label="LinkedIn"
                >
                  <LinkedInBrandIcon />
                </a>
                <a
                  href={BRAND.socials[2].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn social-brand-x"
                  aria-label="X"
                >
                  <XBrandIcon />
                </a>
                <a
                  href={`mailto:${BRAND.contacts.officialEmail}`}
                  className="social-icon-btn social-brand-mail"
                  aria-label="Email LUXTRIL"
                >
                  <GmailBrandIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
