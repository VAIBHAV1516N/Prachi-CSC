interface BrandLogoProps {
  className?: string;
}

/**
 * Custom CSC & Citizen Digital Service Emblem:
 * Tricolor civic orbital arcs (Saffron & Emerald) framing a Civic Cobalt
 * portal seal with an integrated counter terminal & verified service check.
 */
export function BrandLogo({ className = 'h-6 w-6 sm:h-7 sm:w-7' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top Saffron Digital Orbital Arc */}
      <path
        d="M7.5 20.5C8.3 12.6 15 6.8 23.2 7.1C27.5 7.2 31.3 9 34 11.9"
        stroke="#D95A15"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="35.8" cy="14.2" r="2.1" fill="#D95A15" />

      {/* Bottom Emerald Digital Orbital Arc */}
      <path
        d="M36.5 23.5C35.7 31.4 29 37.2 20.8 36.9C16.5 36.8 12.7 35 10 32.1"
        stroke="#0F7B53"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="8.2" cy="29.8" r="2.1" fill="#0F7B53" />

      {/* Central Civic Cobalt CSC Portal Circle */}
      <circle cx="22" cy="22" r="11" fill="#16429B" />

      {/* Subtle Globe Meridian Rings */}
      <ellipse
        cx="22"
        cy="22"
        rx="5.2"
        ry="10.5"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.1"
      />
      <line
        x1="11.5"
        y1="22"
        x2="32.5"
        y2="22"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.1"
      />

      {/* Crisp White Service Counter Monitor & Check */}
      <rect
        x="15.2"
        y="16.2"
        width="13.6"
        height="9.4"
        rx="2"
        fill="#FFFFFF"
      />
      <path
        d="M19.2 21L21.1 22.8L25 18.8"
        stroke="#16429B"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 25.6V27.9M18.8 28.2H25.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
