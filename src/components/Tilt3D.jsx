import React, { useCallback, useRef } from 'react';

/**
 * Lightweight GPU-accelerated 3D perspective tilt + moving gold specular glare.
 * Automatically inert on touch screens and when prefers-reduced-motion is set.
 */
export default function Tilt3D({
  children,
  className = '',
  maxTilt = 6,
  perspective = 1100,
  glare = true,
}) {
  const ref = useRef(null);
  const reducedRef = useRef(null);

  const canTilt = useCallback(() => {
    if (typeof window === 'undefined') return false;
    if (reducedRef.current === null) {
      reducedRef.current =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(hover: none)').matches;
    }
    return !reducedRef.current;
  }, []);

  const handleMove = useCallback(
    (e) => {
      if (!canTilt() || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * (maxTilt * 2);
      const ry = (px - 0.5) * (maxTilt * 2);
      const el = ref.current;
      el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-o', '1');
      el.dataset.tilting = 'true';
    },
    [canTilt, maxTilt]
  );

  const handleLeave = useCallback(() => {
    if (!ref.current) return;
    const el = ref.current;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--glare-o', '0');
    delete el.dataset.tilting;
  }, []);

  return (
    <div
      className={`tilt-3d-shell ${className}`}
      style={{ perspective: `${perspective}px` }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div ref={ref} className="tilt-3d-inner">
        {children}
        {glare && <span className="tilt-3d-glare" aria-hidden="true" />}
      </div>
    </div>
  );
}
