import React, { useMemo } from 'react';

interface FallingPetalsProps {
  enabled: boolean;
}

interface PetalSeed {
  id: number;
  leftPercent: number;
  delaySec: number;
  durationSec: number;
  driftPx: number;
  spinDeg: number;
  scale: number;
  kind: 'petal' | 'ribbon';
}

export const FallingPetals: React.FC<FallingPetalsProps> = ({ enabled }) => {
  const items = useMemo<PetalSeed[]>(() => {
    return Array.from({ length: 16 }, (_, idx) => ({
      id: idx,
      leftPercent: (idx * 6.4 + ((idx * 17) % 9)) % 98,
      delaySec: -((idx * 1.9) % 14),
      durationSec: 12 + (idx % 6) * 2.2,
      driftPx: idx % 2 === 0 ? 38 + (idx % 4) * 12 : -(34 + (idx % 4) * 10),
      spinDeg: idx % 2 === 0 ? 220 : -210,
      scale: 0.72 + (idx % 4) * 0.14,
      kind: idx % 4 === 0 ? 'ribbon' : 'petal',
    }));
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="animate-petal absolute -top-10 will-change-transform"
          style={
            {
              left: `${item.leftPercent}%`,
              '--fall-delay': `${item.delaySec}s`,
              '--fall-duration': `${item.durationSec}s`,
              '--drift-x': `${item.driftPx}px`,
              '--spin-deg': `${item.spinDeg}deg`,
            } as React.CSSProperties
          }
        >
          <div style={{ transform: `scale(${item.scale})` }}>
            {item.kind === 'petal' ? (
              <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
                <path
                  d="M10 1C15 5 18 11 16 16C14.5 19.5 11.5 21 10 21C8.5 21 5.5 19.5 4 16C2 11 5 5 10 1Z"
                  fill="#F8BBD0"
                  fillOpacity="0.65"
                />
                <path
                  d="M10 3C12 8 12.5 13 10 18"
                  stroke="#F48FB1"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="24" height="18" viewBox="0 0 36 26" fill="none">
                <path
                  d="M17 12C12 5 4 5 3 11C2 16 10 17 17 13Z"
                  fill="#FCE4EC"
                  stroke="#F48FB1"
                  strokeWidth="1.2"
                />
                <path
                  d="M19 12C24 5 32 5 33 11C34 16 26 17 19 13Z"
                  fill="#FCE4EC"
                  stroke="#F48FB1"
                  strokeWidth="1.2"
                />
                <path d="M17 14L12 23M19 14L24 23" stroke="#F48FB1" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="18" cy="12.5" r="2.2" fill="#F48FB1" />
              </svg>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
