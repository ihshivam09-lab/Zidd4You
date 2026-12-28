"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  /* Environment Overlays */
  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.05; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image: 
          linear-gradient(to right, rgba(212, 175, 55, 0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(212, 175, 55, 0.06) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  /* PHYSICAL SKEUOMORPHIC MATERIALS */
  .text-3d-matte {
      color: #F8F7F4;
      text-shadow: 
          0 10px 30px rgba(0, 0, 0, 0.5), 
          0 2px 4px rgba(0, 0, 0, 0.35);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, #F8F7F4 0%, #D4AF37 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: 
          drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.45)) 
          drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.3));
  }

  .text-card-silver-matte {
      background: linear-gradient(180deg, #FFFDF7 0%, #D4AF37 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: 
          drop-shadow(0px 12px 24px rgba(0,0,0,0.85)) 
          drop-shadow(0px 4px 8px rgba(0,0,0,0.65));
  }

  /* Deep Physical Card with Dynamic Mouse Lighting (Rich Emerald & Gold) */
  .premium-depth-card {
      background: linear-gradient(145deg, #103827 0%, #071710 100%);
      box-shadow: 
          0 40px 100px -20px rgba(0, 0, 0, 0.92),
          0 20px 40px -20px rgba(0, 0, 0, 0.85),
          inset 0 1px 2px rgba(212, 175, 55, 0.28),
          inset 0 -2px 4px rgba(0, 0, 0, 0.85);
      border: 1px solid rgba(212, 175, 55, 0.22);
      position: relative;
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(800px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.1) 0%, transparent 40%);
      mix-blend-mode: screen; transition: opacity 0.3s ease;
  }

  /* Realistic iPhone Mockup Hardware */
  .iphone-bezel {
      background-color: #111;
      box-shadow: 
          inset 0 0 0 2px #52525B, 
          inset 0 0 0 7px #000, 
          0 40px 80px -15px rgba(0,0,0,0.9),
          0 15px 25px -5px rgba(0,0,0,0.7);
      transform-style: preserve-3d;
  }

  .hardware-btn {
      background: linear-gradient(90deg, #404040 0%, #171717 100%);
      box-shadow: 
          -2px 0 5px rgba(0,0,0,0.8),
          inset -1px 0 1px rgba(255,255,255,0.15),
          inset 1px 0 2px rgba(0,0,0,0.8);
      border-left: 1px solid rgba(255,255,255,0.05);
  }
  
  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%);
  }

  .widget-depth {
      background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.015) 100%);
      box-shadow: 
          0 10px 20px rgba(0,0,0,0.35),
          inset 0 1px 1px rgba(212, 175, 55, 0.14),
          inset 0 -1px 1px rgba(0,0,0,0.55);
      border: 1px solid rgba(212, 175, 55, 0.12);
  }

  .floating-ui-badge {
      background: linear-gradient(135deg, rgba(16, 56, 39, 0.78) 0%, rgba(7, 23, 16, 0.88) 100%);
      backdrop-filter: blur(24px); 
      -webkit-backdrop-filter: blur(24px);
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      transform: translateZ(0);
      -webkit-transform: translateZ(0);
      isolation: isolate;
      box-shadow: 
          0 0 0 1px rgba(212, 175, 55, 0.25),
          0 25px 50px -12px rgba(0, 0, 0, 0.85),
          inset 0 1px 1px rgba(212, 175, 55, 0.25),
          inset 0 -1px 1px rgba(0,0,0,0.5);
  }

  /* Physical Tactile Buttons */
  .btn-modern-light, .btn-modern-dark {
      transition: all 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .btn-modern-light {
      background: linear-gradient(180deg, #F3E5AB 0%, #D4AF37 100%);
      color: #071710;
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 2px 4px rgba(0,0,0,0.15), 0 12px 24px -4px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.7), inset 0 -3px 6px rgba(0,0,0,0.12);
  }
  .btn-modern-light:hover {
      transform: translateY(-3px);
      box-shadow: 0 0 0 1px rgba(0,0,0,0.05), 0 6px 12px -2px rgba(0,0,0,0.2), 0 20px 32px -6px rgba(212,175,55,0.35), inset 0 1px 1px rgba(255,255,255,0.8), inset 0 -3px 6px rgba(0,0,0,0.12);
  }
  .btn-modern-light:active {
      transform: translateY(1px);
  }
  .btn-modern-dark {
      background: linear-gradient(180deg, #133B2A 0%, #091E15 100%);
      color: #F8F7F4;
      box-shadow: 0 0 0 1px rgba(212,175,55,0.25), 0 2px 4px rgba(0,0,0,0.6), 0 12px 24px -4px rgba(0,0,0,0.9), inset 0 1px 1px rgba(212,175,55,0.2), inset 0 -3px 6px rgba(0,0,0,0.8);
  }
  .btn-modern-dark:hover {
      transform: translateY(-3px);
      background: linear-gradient(180deg, #194D37 0%, #0D2B1E 100%);
  }
  .btn-modern-dark:active {
      transform: translateY(1px);
  }

  .progress-ring {
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 120;
      stroke-dashoffset: 120;
      stroke-linecap: round;
  }

  /* Dither Wave Backdrop (Champagne Gold on Deep Emerald) */
  .dh-wave {
      --dh-wave-colour: var(--dh-accent, #D4AF37);
      --dh-bg: #071710;
      position: relative;
      overflow: hidden;
      width: 100%;
      height: 100%;
      background: var(--dh-bg);
      color: #F8F7F4;
  }
  .dh-wave-art {
      position: absolute;
      inset: 0 0 auto;
      width: 100%;
      height: max(760px, 60vw);
      pointer-events: none;
  }
  .dh-wave-content {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: clamp(96px, 16vh, 170px) 24px 0;
  }
  .dh-wave--docked .dh-wave-content {
      padding: clamp(48px, 8.5vh, 92px) 24px 0;
  }
  .dh-wave--phone {
      --dh-bg: #05110C;
      position: absolute;
      inset: 0 0 auto;
      height: 255px;
      pointer-events: none;
  }
  .dh-wave--phone .dh-wave-art {
      height: 255px;
  }
  .dh-wave--phone .dh-wave-content {
      display: none;
  }
  .dh-phone-swatch {
      background-color: #D4AF37;
      background-image: radial-gradient(circle, rgba(255, 255, 255, 0.45) 1px, transparent 1px);
      background-size: 4px 4px;
  }
  .dh-wave-deep,
  .dh-wave-top {
      stop-color: color-mix(in srgb, var(--dh-wave-colour) 78%, #071710);
      fill: color-mix(in srgb, var(--dh-wave-colour) 78%, #071710);
  }
  .dh-wave-mid {
      stop-color: var(--dh-wave-colour);
  }
  .dh-wave-pale {
      stop-color: color-mix(in srgb, var(--dh-wave-colour) 48%, var(--dh-bg));
  }
  .dh-wave-foam {
      fill: color-mix(in srgb, var(--dh-wave-colour) 22%, var(--dh-bg));
  }
  @keyframes dh-wave-tide {
      from { transform: translate3d(0, -6px, 0); }
      to { transform: translate3d(0, 22px, 0); }
  }
  .dh-wave-tide {
      animation: dh-wave-tide 7s ease-in-out infinite alternate;
      will-change: transform;
  }
  .dh-wave-tide--slow {
      animation-duration: 9s;
      animation-delay: -3s;
  }
  @media (prefers-reduced-motion: reduce) {
      .dh-wave-tide { animation: none; }
  }

  /* Dither Buttons */
  @property --dh-dbutton-from {
      syntax: "<percentage>";
      inherits: true;
      initial-value: 58%;
  }
  .dh-dbutton {
      --dh-dbutton-colour: var(--dh-accent, #D4AF37);
      --dh-dbutton-dots: color-mix(in oklab, var(--dh-dbutton-colour) 68%, #071710);
      --dh-dbutton-from: 58%;
      position: relative;
      isolation: isolate;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.6em;
      height: 2.75em;
      padding: 0 1.05em 0 1.2em;
      overflow: hidden;
      border: 0;
      border-radius: 0.65em;
      background: var(--dh-dbutton-colour);
      box-shadow:
          inset 0 0 0 1px rgb(255 255 255 / 0.35),
          0 8px 24px rgb(0 0 0 / 0.35);
      color: var(--dh-on-accent, #071710);
      font-size: 0.95rem;
      font-weight: 600;
      letter-spacing: -0.01em;
      text-decoration: none;
      cursor: pointer;
      transition:
          --dh-dbutton-from 700ms cubic-bezier(0.23, 1, 0.32, 1),
          transform 150ms cubic-bezier(0.23, 1, 0.32, 1);
  }
  .dh-dbutton::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      background: var(--dh-dbutton-dots);
      -webkit-mask-image: radial-gradient(circle, #000 0.085em, transparent 0.11em), linear-gradient(90deg, transparent var(--dh-dbutton-from), #000 calc(var(--dh-dbutton-from) + 55%));
      mask-image: radial-gradient(circle, #000 0.085em, transparent 0.11em), linear-gradient(90deg, transparent var(--dh-dbutton-from), #000 calc(var(--dh-dbutton-from) + 55%));
      -webkit-mask-size: 0.3em 0.3em, auto;
      mask-size: 0.3em 0.3em, auto;
      -webkit-mask-composite: source-in;
      mask-composite: intersect;
  }
  .dh-dbutton svg {
      transition: transform 350ms cubic-bezier(0.23, 1, 0.32, 1);
  }
  .dh-dbutton:active {
      transform: scale(0.97);
  }
  .dh-dbutton:focus-visible {
      outline: 2px solid #D4AF37;
      outline-offset: 2px;
  }
  @media (hover: hover) {
      .dh-dbutton:hover {
          --dh-dbutton-from: 8%;
      }
      .dh-dbutton:hover svg {
          transform: translateX(0.2em);
      }
  }
  .dh-dbutton[data-quiet] {
      --dh-dbutton-dots: color-mix(in srgb, var(--dh-dbutton-colour) 34%, transparent);
      background: #0F2E20;
      box-shadow:
          0 0 0 1px rgba(212, 175, 55, 0.35),
          0 8px 24px rgb(0 0 0 / 0.28);
      color: #F8F7F4;
  }
  @media (prefers-reduced-motion: reduce) {
      .dh-wave-tide,
      .dh-dbutton,
      .dh-dbutton svg {
          transition: none;
      }
  }
  .dh-dbutton-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.75em;
  }
  .dh-dbutton--sm {
      height: 26px;
      padding: 0 10px;
      font-size: 10px;
      border-radius: 8px;
      gap: 5px;
  }
  .dh-dbutton--sm svg {
      width: 10px;
      height: 10px;
  }
`;

const DH_WAVE_PATH =
  "M-200 -60H1480V250C1380 215 1150 200 1040 250C960 290 940 330 860 350C700 395 560 400 420 360C280 320 120 300 -200 340Z";
const DH_FOAM_PATH =
  "M-200 -60H1480V282C1380 247 1150 232 1040 282C960 322 940 362 860 382C700 427 560 432 420 392C280 352 120 332 -200 372Z";
const DH_SOLID_PATH =
  "M-200 -60H1480V140C1380 105 1150 90 1040 140C960 180 940 220 860 240C700 285 560 290 420 250C280 210 120 190 -200 230Z";

export function DitherWave({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const seaId = `dhw-sea-${uid}`;
  const dotsId = `dhw-dots-${uid}`;
  const ditherId = `dhw-dither-${uid}`;
  const softId = `dhw-soft-${uid}`;
  const gridId = `dhw-grid-${uid}`;
  const seaMaskId = `dhw-sea-mask-${uid}`;
  const foamMaskId = `dhw-foam-mask-${uid}`;

  return (
    <section className={cn("dh-wave", className)}>
      <svg
        className="dh-wave-art"
        viewBox="0 0 1280 760"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={seaId}
            x1="0"
            y1="0"
            x2="0"
            y2="660"
            gradientUnits="userSpaceOnUse"
          >
            <stop className="dh-wave-deep" offset="0" />
            <stop className="dh-wave-mid" offset=".55" />
            <stop className="dh-wave-pale" offset="1" />
          </linearGradient>
          <pattern
            id={dotsId}
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <rect width="3.6" height="3.6" fill="#fff" />
          </pattern>
          <filter
            id={ditherId}
            x="-10%"
            y="-20%"
            width="120%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="30" result="blur" />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.21"
              numOctaves="1"
              seed="11"
              result="noise"
            />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.7 0 0 0 -0.35"
              result="grain"
            />
            <feComposite
              in="blur"
              in2="grain"
              operator="arithmetic"
              k1="0"
              k2="1"
              k3="1"
              k4="-1"
              result="sum"
            />
            <feComponentTransfer in="sum">
              <feFuncA type="linear" slope="60" intercept="0" />
            </feComponentTransfer>
          </filter>
          <filter id={softId} x="-10%" y="-20%" width="120%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <mask
            id={gridId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1280"
            height="660"
          >
            <rect width="1280" height="660" fill={`url(#${dotsId})`} />
          </mask>
          <mask
            id={seaMaskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1280"
            height="660"
            style={{ maskType: "alpha" }}
          >
            <g mask={`url(#${gridId})`}>
              <path filter={`url(#${ditherId})`} fill="#fff" d={DH_WAVE_PATH} />
            </g>
          </mask>
          <mask
            id={foamMaskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1280"
            height="660"
            style={{ maskType: "alpha" }}
          >
            <g mask={`url(#${gridId})`}>
              <path filter={`url(#${ditherId})`} fill="#fff" d={DH_FOAM_PATH} />
            </g>
          </mask>
        </defs>
        <rect className="dh-wave-top" width="1280" height="200" />
        <g transform="translate(0 100)">
          <rect
            className="dh-wave-foam dh-wave-tide dh-wave-tide--slow"
            width="1280"
            height="660"
            mask={`url(#${foamMaskId})`}
          />
          <rect
            className="dh-wave-tide"
            width="1280"
            height="660"
            fill={`url(#${seaId})`}
            mask={`url(#${seaMaskId})`}
          />
          <path
            className="dh-wave-tide"
            filter={`url(#${softId})`}
            fill={`url(#${seaId})`}
            d={DH_SOLID_PATH}
          />
        </g>
      </svg>
      <div className="dh-wave-content">{children}</div>
    </section>
  );
}

export interface DitherButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  quiet?: boolean;
  arrow?: boolean;
}

export function DitherButton({
  children,
  quiet = false,
  arrow = true,
  className,
  ...props
}: DitherButtonProps) {
  return (
    <a
      className={cn("dh-dbutton", className)}
      data-quiet={quiet ? "" : undefined}
      {...props}
    >
      {children}
      {arrow && (
        <svg
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 8h9.500M8.500 4l4 4-4 4" />
        </svg>
      )}
    </a>
  );
}

export interface HeroCtaConfig {
  label: string;
  sublabel: string;
  href: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  icon?: React.ReactNode;
}

export interface HeroBadgeConfig {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

export interface HeroPhoneFeatureConfig {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  tag?: string;
  accent?: "blue" | "emerald" | "indigo";
}

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  brandClassName?: string;
  tagline1?: string;
  tagline2?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  cardCoverImage?: string;
  cardCoverAlt?: string;
  cardCoverHref?: string;
  cardAspectRatio?: number;
  dockCardAtEnd?: boolean;
  metricValue?: number;
  metricLabel?: string;
  metricSublabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  showDitherWave?: boolean;
  ctaButtonsVariant?: "modern" | "dither";
  phoneEyebrow?: string;
  phoneTitle?: string;
  phoneAvatar?: string;
  phonePreviewImage?: string;
  phonePreviewAlt?: string;
  phonePreviewTag?: string;
  phoneFeatures?: [HeroPhoneFeatureConfig, HeroPhoneFeatureConfig];
  badges?: [HeroBadgeConfig, HeroBadgeConfig];
  primaryCta?: HeroCtaConfig;
  secondaryCta?: HeroCtaConfig;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  scrollDistancePx?: number;
}

export function CinematicHero({
  brandName = "Zidd4You",
  brandClassName,
  tagline1 = "Zero-skip discipline,",
  tagline2 = "verified mastery.",
  cardHeading = "Locked in. No excuses.",
  cardDescription,
  metricValue = 100,
  metricLabel = "Mastery Gate",
  metricSublabel = "1h Focus + 10m AI Proof",
  ctaHeading = "Turn daily zidd into official proof.",
  ctaDescription,
  showDitherWave = true,
  ctaButtonsVariant = "dither",
  phoneEyebrow = "LOCKED BY ZIDD4YOU",
  phoneTitle = "Day 30 · Mastery",
  phoneAvatar = "Z4U",
  phoneFeatures,
  badges,
  primaryCta,
  secondaryCta,
  scrollDistancePx = 2200,
  className,
  ...props
}: CinematicHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const pin = pinRef.current;
    const card = cardRef.current;
    const intro = introRef.current;
    const phone = phoneRef.current;
    const cta = ctaRef.current;
    const ring = ringRef.current;
    if (!root || !pin || !card || !intro || !phone || !cta) return;

    const ctx = gsap.context(() => {
      gsap.set(".gsap-reveal", { autoAlpha: 1 });
      gsap.set(card, { scale: 0.92, y: 40 });
      gsap.set(phone, { y: 80, opacity: 0, rotateY: -12, rotateX: 8 });
      gsap.set(cta, { y: 60, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: `+=${scrollDistancePx}`,
          scrub: 0.8,
          pin,
          anticipatePin: 1,
        },
      });

      // Stage 1: Intro fades up, card expands
      tl.to(intro, { y: -60, opacity: 0, duration: 0.28 }, 0)
        .to(card, { scale: 1, y: 0, duration: 0.3 }, 0)
        // Stage 2: iPhone mockup glides in & progress ring fills
        .to(
          phone,
          { y: 0, opacity: 1, rotateY: -4, rotateX: 2, duration: 0.35 },
          0.18
        )
        .to(
          ring,
          {
            strokeDashoffset: Math.max(0, 120 - (120 * Math.min(100, metricValue)) / 100),
            duration: 0.35,
          },
          0.25
        )
        // Stage 3: Card & phone lift to reveal DitherWave CTA
        .to(card, { y: -120, opacity: 0.15, scale: 0.95, duration: 0.35 }, 0.62)
        .to(cta, { y: 0, opacity: 1, duration: 0.35 }, 0.68);
    }, root);

    return () => ctx.revert();
  }, [metricValue, scrollDistancePx]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mouse-x", `${x}%`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative w-full overflow-hidden bg-[#071710] text-[#F8F7F4]",
        className
      )}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />

      <div
        ref={pinRef}
        className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 pt-20 pb-10 sm:px-6"
      >
        <div className="film-grain" aria-hidden="true" />
        <div className="bg-grid-theme pointer-events-none absolute inset-0" aria-hidden="true" />

        {/* Stage 1 Intro */}
        <div
          ref={introRef}
          className="gsap-reveal pointer-events-none absolute inset-x-0 top-24 z-20 mx-auto max-w-4xl px-4 text-center sm:top-28"
        >
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#D4AF37]">
            {brandName}
          </p>
          <h1
            className={cn(
              "mt-3 text-[clamp(2.35rem,6vw,4.5rem)] font-extrabold leading-[1.04] tracking-tight text-3d-matte",
              brandClassName
            )}
          >
            <span>{tagline1}</span>{" "}
            <span className="text-silver-matte block sm:inline">{tagline2}</span>
          </h1>
        </div>

        {/* Stage 2 Expanding Depth Card + iPhone Mockup */}
        <div
          ref={cardRef}
          onMouseMove={handleCardMouseMove}
          className="premium-depth-card relative z-10 mx-auto mt-24 w-full max-w-5xl rounded-[2rem] p-6 sm:mt-28 sm:p-10 lg:p-12"
        >
          <div className="card-sheen" aria-hidden="true" />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-card-silver-matte text-2xl font-extrabold tracking-tight sm:text-4xl">
                {cardHeading}
              </h2>
              {cardDescription && (
                <p className="mt-4 text-sm leading-relaxed text-[#A3B8AE] sm:text-base">
                  {cardDescription}
                </p>
              )}

              {badges && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {badges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="floating-ui-badge flex items-center gap-3 rounded-2xl p-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071710] text-[#D4AF37] border border-[#D4AF37]/30">
                        {badge.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#F8F7F4]">
                          {badge.title}
                        </p>
                        <p className="truncate text-xs text-[#A3B8AE]">
                          {badge.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3D iPhone Hardware Mockup */}
            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div
                ref={phoneRef}
                className="iphone-bezel relative w-full max-w-[295px] rounded-[2.6rem] p-2.5"
              >
                <div className="hardware-btn absolute -left-1 top-24 h-10 w-1 rounded-l" />
                <div className="hardware-btn absolute -left-1 top-36 h-10 w-1 rounded-l" />

                <div className="relative overflow-hidden rounded-[2.1rem] bg-[#05110C] px-4 pb-5 pt-7">
                  {showDitherWave && <DitherWave className="dh-wave--phone" />}
                  <div className="screen-glare pointer-events-none absolute inset-0 z-20" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                          {phoneEyebrow}
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-[#F8F7F4]">
                          {phoneTitle}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#071710] text-[10px] font-black text-[#D4AF37]">
                        {phoneAvatar}
                      </span>
                    </div>

                    {/* Progress Ring Widget */}
                    <div className="widget-depth mt-4 flex items-center gap-3.5 rounded-2xl p-3.5">
                      <svg width="48" height="48" viewBox="0 0 48 48" className="shrink-0">
                        <circle
                          cx="24"
                          cy="24"
                          r="19"
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="4"
                        />
                        <circle
                          ref={ringRef}
                          cx="24"
                          cy="24"
                          r="19"
                          fill="none"
                          stroke="#D4AF37"
                          strokeWidth="4"
                          className="progress-ring"
                        />
                      </svg>
                      <div>
                        <p className="text-sm font-extrabold text-[#F8F7F4]">
                          {metricValue}% {metricLabel}
                        </p>
                        <p className="text-[11px] text-[#A3B8AE]">{metricSublabel}</p>
                      </div>
                    </div>

                    {/* Phone Feature Rows */}
                    {phoneFeatures && (
                      <div className="mt-3 space-y-2.5">
                        {phoneFeatures.map((feat, idx) => {
                          const isGold = feat.accent === "blue" || feat.accent === "indigo";
                          return (
                            <div
                              key={idx}
                              className="widget-depth flex items-center justify-between gap-2 rounded-2xl p-3"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                                  style={{
                                    backgroundColor: isGold
                                      ? "rgba(212, 175, 55, 0.16)"
                                      : "rgba(16, 185, 129, 0.16)",
                                    color: isGold ? "#D4AF37" : "#10B981",
                                  }}
                                >
                                  {feat.icon}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-bold text-[#F8F7F4]">
                                    {feat.title}
                                  </p>
                                  <p className="truncate text-[10px] text-[#A3B8AE]">
                                    {feat.subtitle}
                                  </p>
                                </div>
                              </div>
                              {feat.tag && (
                                <span
                                  className="shrink-0 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider"
                                  style={{
                                    backgroundColor: isGold
                                      ? "rgba(212, 175, 55, 0.18)"
                                      : "rgba(16, 185, 129, 0.18)",
                                    color: isGold ? "#F3E5AB" : "#10B981",
                                  }}
                                >
                                  {feat.tag}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stage 3 DitherWave Final CTA Overlay */}
        <div
          ref={ctaRef}
          className="absolute inset-0 z-30 flex items-center justify-center"
        >
          {showDitherWave ? (
            <DitherWave className="dh-wave--docked flex items-center justify-center">
              <div className="mx-auto max-w-2xl pb-16">
                <h2 className="text-3xl font-extrabold tracking-tight text-[#F8F7F4] sm:text-5xl">
                  {ctaHeading}
                </h2>
                {ctaDescription && (
                  <p className="mt-4 text-sm leading-relaxed text-[#E2ECE7] sm:text-base">
                    {ctaDescription}
                  </p>
                )}

                <div className="dh-dbutton-row mt-8">
                  {primaryCta &&
                    (ctaButtonsVariant === "dither" ? (
                      <DitherButton href={primaryCta.href}>
                        {primaryCta.label}
                      </DitherButton>
                    ) : (
                      <a
                        href={primaryCta.href}
                        className="btn-modern-light inline-flex min-h-[48px] items-center rounded-2xl px-6 text-sm font-bold"
                      >
                        {primaryCta.label}
                      </a>
                    ))}

                  {secondaryCta &&
                    (ctaButtonsVariant === "dither" ? (
                      <DitherButton href={secondaryCta.href} quiet>
                        {secondaryCta.label}
                      </DitherButton>
                    ) : (
                      <a
                        href={secondaryCta.href}
                        className="btn-modern-dark inline-flex min-h-[48px] items-center rounded-2xl px-6 text-sm font-bold"
                      >
                        {secondaryCta.label}
                      </a>
                    ))}
                </div>
              </div>
            </DitherWave>
          ) : null}
        </div>
      </div>
    </div>
  );
}
