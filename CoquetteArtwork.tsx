import React from 'react';
import { WaxSealType } from '../types/letter';

export const SilkRibbonBow: React.FC<{ className?: string }> = ({ className = 'w-14 h-10' }) => (
  <svg
    viewBox="0 0 120 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left & right satin tails */}
    <path
      d="M57 44C46 56 34 68 20 77C25 70 28 64 26 58C36 53 47 47 57 42Z"
      fill="#F48FB1"
      stroke="#C2185B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M63 44C74 56 86 68 100 77C95 70 92 64 94 58C84 53 73 47 63 42Z"
      fill="#F48FB1"
      stroke="#C2185B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Left bow loop */}
    <path
      d="M56 38C41 16 14 14 11 32C8 49 34 52 56 41Z"
      fill="#FCE4EC"
      stroke="#C2185B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M51 37C39 24 22 25 20 33C19 41 35 42 51 39Z"
      fill="#F8BBD0"
      opacity="0.7"
    />
    {/* Right bow loop */}
    <path
      d="M64 38C79 16 106 14 109 32C112 49 86 52 64 41Z"
      fill="#FCE4EC"
      stroke="#C2185B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M69 37C81 24 98 25 100 33C101 41 85 42 69 39Z"
      fill="#F8BBD0"
      opacity="0.7"
    />
    {/* Center knot */}
    <rect
      x="53"
      y="32"
      width="14"
      height="15"
      rx="6"
      fill="#F48FB1"
      stroke="#C2185B"
      strokeWidth="1.8"
    />
    <path d="M56 36H64" stroke="#FFF9FA" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
  </svg>
);

export const WaxSealBadge: React.FC<{
  seal: WaxSealType;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ seal, size = 'md', className = '' }) => {
  const dimensions =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm">
        {/* Scalloped melted wax silhouette */}
        <path
          d="M32 4C37 4 40 7 44 6C49 5 53 9 54 14C55 18 59 21 59 26C59 31 57 35 58 39C59 44 55 49 51 51C47 53 45 58 40 58C35 58 32 56 27 58C22 60 17 56 15 52C12 48 7 46 7 40C7 35 5 31 6 26C7 21 6 16 10 13C14 10 17 6 22 6C26 6 28 4 32 4Z"
          fill="#C2185B"
        />
        {/* Highlight rim */}
        <circle cx="32" cy="32" r="20.5" fill="#AD1457" stroke="#F48FB1" strokeWidth="1.3" strokeOpacity="0.65" />
        <circle cx="32" cy="32" r="17.5" fill="none" stroke="#FCE4EC" strokeWidth="0.9" strokeOpacity="0.45" strokeDasharray="2 2" />

        {/* Inner embossed emblem */}
        {seal === 'bow' && (
          <g fill="none" stroke="#FCE4EC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M30 31C24 24 18 25 18 30C18 35 24 35 30 32Z" fill="#FCE4EC" fillOpacity="0.22" />
            <path d="M34 31C40 24 46 25 46 30C46 35 40 35 34 32Z" fill="#FCE4EC" fillOpacity="0.22" />
            <path d="M30 33L24 42M34 33L40 42" />
            <circle cx="32" cy="31.5" r="2.3" fill="#FCE4EC" />
          </g>
        )}

        {seal === 'heart' && (
          <path
            d="M32 42.5C32 42.5 21 35.5 21 28C21 24.4 23.8 21.8 27 21.8C29.2 21.8 31 23 32 24.6C33 23 34.8 21.8 37 21.8C40.2 21.8 43 24.4 43 28C43 35.5 32 42.5 32 42.5Z"
            fill="#FCE4EC"
            fillOpacity="0.9"
          />
        )}

        {seal === 'letter' && (
          <g fill="none" stroke="#FCE4EC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="21" y="24" width="22" height="16" rx="2.5" fill="#FCE4EC" fillOpacity="0.16" />
            <path d="M22 25L32 33L42 25" />
          </g>
        )}

        {seal === 'flower' && (
          <g fill="#FCE4EC" fillOpacity="0.88">
            <circle cx="32" cy="23.5" r="4" />
            <circle cx="40" cy="29.5" r="4" />
            <circle cx="37" cy="38.5" r="4" />
            <circle cx="27" cy="38.5" r="4" />
            <circle cx="24" cy="29.5" r="4" />
            <circle cx="32" cy="32" r="3.4" fill="#C2185B" stroke="#FCE4EC" strokeWidth="1.2" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const VintagePostageStamp: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Postmark waves */}
    <path
      d="M4 22C12 18 20 26 28 22M4 30C12 26 20 34 28 30M4 38C12 34 20 42 28 38"
      stroke="#F48FB1"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.7"
    />
    <circle cx="26" cy="30" r="13" stroke="#F48FB1" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.75" />
    {/* Stamp frame */}
    <rect
      x="38"
      y="6"
      width="44"
      height="52"
      rx="2"
      fill="#FFF9FA"
      stroke="#F8BBD0"
      strokeWidth="1.5"
      strokeDasharray="3 2"
    />
    <rect x="43" y="11" width="34" height="42" fill="#FCE4EC" opacity="0.65" />
    {/* Delicate rose inside stamp */}
    <path
      d="M60 44V31M60 37C56 36 54 33 54 33M60 35C64 34 66 31 66 31"
      stroke="#C2185B"
      strokeWidth="1.3"
      strokeLinecap="round"
      opacity="0.75"
    />
    <circle cx="60" cy="26" r="5" fill="#F48FB1" stroke="#C2185B" strokeWidth="1.2" />
    <path d="M58 25C59 24 61 24 62 25" stroke="#FFF9FA" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

export const FloralCornerSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 84C24 64 42 46 74 28"
      stroke="#C89F9C"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M28 64C22 54 24 44 34 44C36 52 33 58 28 64Z"
      fill="#F8BBD0"
      opacity="0.7"
    />
    <path
      d="M46 46C56 44 64 48 62 56C54 57 48 53 46 46Z"
      fill="#F8BBD0"
      opacity="0.7"
    />
    {/* Blossom 1 */}
    <g transform="translate(68 26)">
      <circle cx="0" cy="-7" r="4.5" fill="#F48FB1" opacity="0.85" />
      <circle cx="7" cy="-2" r="4.5" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="1" />
      <circle cx="4" cy="6" r="4.5" fill="#F48FB1" opacity="0.85" />
      <circle cx="-4" cy="6" r="4.5" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="1" />
      <circle cx="-7" cy="-2" r="4.5" fill="#F48FB1" opacity="0.85" />
      <circle cx="0" cy="0" r="2.8" fill="#C2185B" />
    </g>
    {/* Blossom 2 */}
    <g transform="translate(36 58) scale(0.72)">
      <circle cx="0" cy="-7" r="4.5" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="1" />
      <circle cx="7" cy="-2" r="4.5" fill="#F48FB1" opacity="0.8" />
      <circle cx="4" cy="6" r="4.5" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="1" />
      <circle cx="-4" cy="6" r="4.5" fill="#F48FB1" opacity="0.8" />
      <circle cx="-7" cy="-2" r="4.5" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="1" />
      <circle cx="0" cy="0" r="2.6" fill="#C2185B" />
    </g>
  </svg>
);
