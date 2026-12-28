import React from "react";

interface ZiddLogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Custom Zidd4You SVG Logo Mark:
 * Rounded-square tile featuring a brushed champagne gold "Z" fused with an
 * architectural padlock loop, integrated checkmark notch, and verification dot.
 */
export function ZiddLogoMark({ className = "", size = 36 }: ZiddLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ziddChampagneGold" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3E5AB" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>

      {/* Rounded-square dark jade tile */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#0D2B1E"
        stroke="url(#ziddChampagneGold)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />

      {/* Architectural padlock shackle loop */}
      <path
        d="M14 14V11.5C14 8.46243 16.4624 6 19.5 6H20.5C23.5376 6 26 8.46243 26 11.5V14"
        stroke="url(#ziddChampagneGold)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Fused "Z" with integrated checkmark notch */}
      <path
        d="M11.5 15.5H28.5L13.5 29.5H24.5L29 25"
        stroke="url(#ziddChampagneGold)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Verification dot */}
      <circle cx="29.5" cy="11.5" r="2.1" fill="#F3E5AB" />
    </svg>
  );
}
