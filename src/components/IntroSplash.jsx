import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/luxtrilData';

const SESSION_KEY = 'luxtril_intro_seen';
const INTRO_DURATION_MS = 2600;
const EXIT_DURATION_MS = 560;

function shouldShowIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function IntroSplash() {
  const [visible, setVisible] = useState(shouldShowIntro);
  const [exiting, setExiting] = useState(false);

  const dismiss = useCallback(() => {
    setExiting((already) => {
      if (already) return true;
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
      return true;
    });
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    document.body.style.overflow = 'hidden';

    const autoTimer = window.setTimeout(dismiss, INTRO_DURATION_MS);
    return () => {
      window.clearTimeout(autoTimer);
      document.body.style.overflow = '';
    };
  }, [visible, dismiss]);

  useEffect(() => {
    if (!exiting) return undefined;
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
    }, EXIT_DURATION_MS);
    return () => window.clearTimeout(hideTimer);
  }, [exiting]);

  if (!visible) return null;

  return (
    <div
      className={`lux-intro${exiting ? ' is-exiting' : ''}`}
      role="dialog"
      aria-label="Welcome to LUXTRIL"
      aria-live="polite"
    >
      <div className="lux-intro-bg" aria-hidden="true" />
      <div className="lux-intro-vignette" aria-hidden="true" />

      <div className="lux-intro-center">
        <div className="lux-intro-emblem">
          <span className="lux-intro-ring lux-intro-ring-outer" aria-hidden="true" />
          <span className="lux-intro-ring lux-intro-ring-inner" aria-hidden="true" />
          <img
            src="/assets/favicon-180.png"
            alt="LUXTRIL emblem"
            className="lux-intro-logo"
            width="108"
            height="108"
          />
        </div>

        <span className="lux-intro-kicker">Welcome to</span>
        <div className="lux-intro-wordmark">{BRAND.name}</div>
        <div className="lux-intro-rule" aria-hidden="true" />
        <p className="lux-intro-tagline">{BRAND.tagline}</p>
        <p className="lux-intro-sub">Your neighbourhood, booked.</p>
      </div>

      <button type="button" className="lux-intro-skip" onClick={dismiss}>
        Skip intro <ArrowRight size={13} aria-hidden="true" />
      </button>

      <div className="lux-intro-progress" aria-hidden="true">
        <span className="lux-intro-progress-bar" />
      </div>
    </div>
  );
}
