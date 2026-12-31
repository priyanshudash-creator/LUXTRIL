import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { INDIA_MAP_PATH } from '../data/indiaMapPath';
import { useTheme } from '../context/ThemeContext';

const HUB = { x: 283.4, y: 272.5 };

const CITIES = [
  {
    name: 'Bhubaneswar',
    x: 283.4,
    y: 272.5,
    live: true,
    phase: 'Phase 1 · Live Now',
    note: 'Saheed Nagar · Unit-4 · Old Town',
    lx: 299,
    ly: 270,
    anchor: 'start',
  },
  {
    name: 'Delhi NCR',
    x: 161.7,
    y: 146.7,
    live: false,
    phase: 'Phase 3 · Coming Soon',
    note: 'Planned national hub expansion',
    lx: 173,
    ly: 144,
    anchor: 'start',
  },
  {
    name: 'Mumbai',
    x: 100.5,
    y: 291.0,
    live: false,
    phase: 'Phase 3 · Coming Soon',
    note: 'Planned national hub expansion',
    lx: 88,
    ly: 295,
    anchor: 'end',
  },
  {
    name: 'Kolkata',
    x: 319.2,
    y: 238.1,
    live: false,
    phase: 'Phase 3 · Coming Soon',
    note: 'Planned national hub expansion',
    lx: 331,
    ly: 242,
    anchor: 'start',
  },
  {
    name: 'Hyderabad',
    x: 179.7,
    y: 316.5,
    live: false,
    phase: 'Phase 3 · Coming Soon',
    note: 'Planned national hub expansion',
    lx: 167,
    ly: 320,
    anchor: 'end',
  },
  {
    name: 'Bengaluru',
    x: 167.1,
    y: 383.3,
    live: false,
    phase: 'Phase 3 · Coming Soon',
    note: 'Planned national hub expansion',
    lx: 155,
    ly: 388,
    anchor: 'end',
  },
  {
    name: 'Chennai',
    x: 204.9,
    y: 381.6,
    live: false,
    phase: 'Phase 3 · Coming Soon',
    note: 'Planned national hub expansion',
    lx: 217,
    ly: 386,
    anchor: 'start',
  },
];

function arcPath(to) {
  const mx = (HUB.x + to.x) / 2;
  const my = (HUB.y + to.y) / 2;
  const dx = to.x - HUB.x;
  const dy = to.y - HUB.y;
  const dist = Math.hypot(dx, dy);
  const lift = Math.min(48, dist * 0.22);
  const cx = mx - (dy / dist) * lift;
  const cy = my + (dx / dist) * lift;
  return `M${HUB.x},${HUB.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${to.x},${to.y}`;
}

export default function IndiaCoverageMap() {
  const [selected, setSelected] = useState(CITIES[0]);
  const { isDay } = useTheme();

  const p = isDay
    ? {
        dot: 'rgba(154, 110, 16, 0.28)',
        glowStart: 'rgba(212, 165, 45, 0.24)',
        glowMid: 'rgba(184, 134, 26, 0.08)',
        glowEnd: 'rgba(212, 165, 45, 0)',
        land: '#efe8da',
        ringA: 'rgba(154, 110, 16, 0.26)',
        ringB: 'rgba(154, 110, 16, 0.16)',
        coast: 'rgba(154, 110, 16, 0.65)',
        arcActive: '#9a6e10',
        arcIdle: 'rgba(154, 110, 16, 0.34)',
        pulse: '#b8861a',
        hubFill: '#b8861a',
        hubCore: '#ffffff',
        hubHalo: 'rgba(184, 134, 26, 0.2)',
        hubText: '#15120d',
        hubSub: '#9a6e10',
        cityActive: '#b8861a',
        cityIdle: '#9a6e10',
        cityStroke: '#ffffff',
        labelActive: '#15120d',
        labelIdle: '#4b453a',
      }
    : {
        dot: 'rgba(245, 203, 87, 0.26)',
        glowStart: 'rgba(245, 203, 87, 0.26)',
        glowMid: 'rgba(212, 165, 45, 0.06)',
        glowEnd: 'rgba(212, 165, 45, 0)',
        land: '#0e0c09',
        ringA: 'rgba(245, 203, 87, 0.16)',
        ringB: 'rgba(245, 203, 87, 0.1)',
        coast: 'rgba(245, 203, 87, 0.55)',
        arcActive: '#F5CB57',
        arcIdle: 'rgba(212, 165, 45, 0.32)',
        pulse: '#FFE49A',
        hubFill: '#F5CB57',
        hubCore: '#050505',
        hubHalo: 'rgba(245, 203, 87, 0.16)',
        hubText: '#FFE49A',
        hubSub: '#D4A52D',
        cityActive: '#F5CB57',
        cityIdle: '#A98532',
        cityStroke: '#050505',
        labelActive: '#FFE49A',
        labelIdle: '#D2CCC0',
      };

  return (
    <div className="india-map-panel india-hub-card">
      <div className="india-hub-header">
        <div>
          <span className="india-hub-kicker">India expansion network</span>
          <div className="india-map-legend">
            <span className="legend-item">
              <span className="legend-dot-live" aria-hidden="true" />
              Live now
            </span>
            <span className="legend-item">
              <span className="legend-dot-soon" aria-hidden="true" />
              Coming soon
            </span>
          </div>
        </div>
        <span className="india-hub-live-chip">
          <span className="live-beacon" aria-hidden="true">
            <span className="live-beacon-ring" />
            <span className="live-beacon-core" />
          </span>
          BBSR HQ
        </span>
      </div>

      <div className="india-svg-stage">
        <svg
          viewBox="0 0 480 520"
          width="100%"
          role="img"
          aria-label="Interactive expansion map of India highlighting Bhubaneswar as live and major cities coming soon"
        >
          <defs>
            <pattern
              id="lux-india-dots"
              x="0"
              y="0"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.05" fill={p.dot} />
            </pattern>
            <radialGradient id="lux-hub-glow" cx="59%" cy="52%" r="38%">
              <stop offset="0%" stopColor={p.glowStart} />
              <stop offset="55%" stopColor={p.glowMid} />
              <stop offset="100%" stopColor={p.glowEnd} />
            </radialGradient>
            <linearGradient id="lux-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={p.arcActive} />
              <stop offset="100%" stopColor={p.arcIdle} />
            </linearGradient>
            <clipPath id="lux-india-clip">
              <path d={INDIA_MAP_PATH} />
            </clipPath>
          </defs>

          {/* Soft glow anchored over India */}
          <ellipse cx="220" cy="275" rx="185" ry="215" fill="url(#lux-hub-glow)" />

          {/* Dotted grid filled strictly inside India coastline */}
          <path d={INDIA_MAP_PATH} fill={p.land} stroke="none" />
          <rect
            x="0"
            y="0"
            width="480"
            height="520"
            fill="url(#lux-india-dots)"
            clipPath="url(#lux-india-clip)"
          />

          {/* Radar range rings centered on Bhubaneswar */}
          <g clipPath="url(#lux-india-clip)" pointerEvents="none">
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="58"
              fill="none"
              stroke={p.ringA}
              strokeDasharray="3 5"
            />
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="116"
              fill="none"
              stroke={p.ringB}
              strokeDasharray="4 6"
            />
          </g>

          {/* Razor-sharp coastline border */}
          <path
            d={INDIA_MAP_PATH}
            fill="none"
            stroke={p.coast}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Curved expansion route arcs radiating from Bhubaneswar */}
          {CITIES.filter((c) => !c.live).map((city) => {
            const isActive = selected.name === city.name;
            const d = arcPath(city);
            return (
              <g key={`arc-${city.name}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={isActive ? p.arcActive : p.arcIdle}
                  strokeWidth={isActive ? 1.8 : 1}
                  strokeDasharray={isActive ? 'none' : '4 5'}
                  className="india-arc-line"
                />
                {isActive && (
                  <circle r="3" fill={p.pulse}>
                    <animateMotion dur="2.2s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Interactive City Nodes */}
          {CITIES.map((city) => {
            const isActive = selected.name === city.name;
            return (
              <g
                key={city.name}
                className="india-city-node"
                role="button"
                tabIndex="0"
                aria-label={`${city.name} — ${city.phase}`}
                onClick={() => setSelected(city)}
                onMouseEnter={() => setSelected(city)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(city);
                  }
                }}
              >
                {city.live ? (
                  <>
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r="18"
                      fill={p.hubHalo}
                    >
                      <animate
                        attributeName="r"
                        values="9;24;9"
                        dur="2.8s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.9;0.12;0.9"
                        dur="2.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx={city.x} cy={city.y} r="7" fill={p.hubFill} />
                    <circle cx={city.x} cy={city.y} r="2.6" fill={p.hubCore} />
                    <text
                      x={city.lx}
                      y={city.ly}
                      textAnchor={city.anchor}
                      fill={p.hubText}
                      fontSize="13.5"
                      fontWeight="700"
                      fontFamily="Manrope, sans-serif"
                    >
                      {city.name}
                    </text>
                    <text
                      x={city.lx}
                      y={city.ly + 13}
                      textAnchor={city.anchor}
                      fill={p.hubSub}
                      fontSize="8.5"
                      fontWeight="700"
                      letterSpacing="1.8"
                      fontFamily="Manrope, sans-serif"
                    >
                      LIVE NOW
                    </text>
                  </>
                ) : (
                  <>
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={isActive ? 10 : 0}
                      fill={p.hubHalo}
                    />
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={isActive ? 5.5 : 4}
                      fill={isActive ? p.cityActive : p.cityIdle}
                      stroke={p.cityStroke}
                      strokeWidth="1.2"
                    />
                    <text
                      x={city.lx}
                      y={city.ly}
                      textAnchor={city.anchor}
                      fill={isActive ? p.labelActive : p.labelIdle}
                      fontSize="11"
                      fontWeight={isActive ? '700' : '500'}
                      fontFamily="Manrope, sans-serif"
                    >
                      {city.name}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Telemetry Footer Pill */}
      <div className={`india-hub-readout${selected.live ? ' is-live' : ''}`}>
        <span className="india-readout-icon" aria-hidden="true">
          <MapPin size={15} />
        </span>
        <div className="india-readout-copy">
          <b>{selected.name}</b>
          <small>{selected.note}</small>
        </div>
        <span className="india-readout-badge">{selected.phase}</span>
      </div>
    </div>
  );
}
