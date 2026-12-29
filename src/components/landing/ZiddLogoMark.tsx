import React from "react";

interface ZiddLogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Custom Zidd4You SVG Logo Mark:
 * Rounded #6D5DFB Royal Indigo tile featuring a crisp white "Z" fused with
 * an architectural padlock loop, integrated checkmark notch, and verification dot.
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
        <linearGradient id="ziddRoyalIndigo" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D5DFB" />
          <stop offset="100%" stopColor="#5848E5" />
        </linearGradient>
      </defs>

      <rect width="40" height="40" rx="11" fill="url(#ziddRoyalIndigo)" />

      {/* Architectural padlock shackle loop */}
      <path
        d="M14.5 14V11.5C14.5 8.73858 16.7386 6.5 19.5 6.5H20.5C23.2614 6.5 25.5 8.73858 25.5 11.5V14"
        stroke="#FFFFFF"
        strokeOpacity="0.92"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Fused "Z" with integrated checkmark notch */}
      <path
        d="M11.5 15.5H28.5L13.5 29.5H24.5L29 25"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Verification dot */}
      <circle cx="29.5" cy="11.5" r="2.2" fill="#A5F3FC" />
    </svg>
  );
}
