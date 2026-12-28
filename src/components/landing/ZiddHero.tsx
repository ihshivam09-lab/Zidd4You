"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ZiddLogoMark } from "./ZiddLogoMark";

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SPRING_GENTLE = { stiffness: 140, damping: 24 };

interface CredentialItem {
  id: string;
  title: string;
  recipient: string;
  accent: string;
  skills: string[];
  code: string;
  hours: string;
  score: string;
}

const CREDENTIALS: CredentialItem[] = [
  {
    id: "fullstack",
    title: "Full-Stack Web Dev",
    recipient: "Aarav Sharma",
    accent: "#D4AF37",
    skills: ["Next.js & React", "Firebase & APIs", "System Design", "Deployment"],
    code: "Z4Y-2026-8F3A9C",
    hours: "94.5h",
    score: "92%",
  },
  {
    id: "ai-auto",
    title: "AI Automation",
    recipient: "Priya Nair",
    accent: "#10B981",
    skills: ["LLM Agents", "Workflow Pipelines", "Prompt Engineering", "API Routing"],
    code: "Z4Y-2026-4C91E2",
    hours: "68.0h",
    score: "95%",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Motion",
    recipient: "Rohan Verma",
    accent: "#E5C158",
    skills: ["Design Systems", "Prototyping", "Micro-interactions", "User Testing"],
    code: "Z4Y-2026-7A20B4",
    hours: "182.0h",
    score: "89%",
  },
];

const NAV_ITEMS = [
  { label: "Roadmaps", href: "#roadmaps" },
  { label: "Focus Lock", href: "#focus-lock" },
  { label: "Mastery Gate", href: "#mastery-gate" },
  { label: "For Business", href: "#business" },
];

interface VerificationContextValue {
  verified: boolean;
  toggle: () => void;
  waveOrigin: { x: number; y: number };
  setWaveOrigin: (origin: { x: number; y: number }) => void;
}

const VerificationContext = createContext<VerificationContextValue | null>(null);

function useVerification() {
  const ctx = useContext(VerificationContext);
  if (!ctx) throw new Error("useVerification must be used inside VerificationProvider");
  return ctx;
}

function VerificationProvider({ children }: { children: ReactNode }) {
  const [verified, setVerified] = useState(false);
  const [waveOrigin, setWaveOrigin] = useState({ x: 50, y: 38 });

  const toggle = useCallback(() => {
    setVerified((prev) => !prev);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === "v" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        toggle();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle]);

  return (
    <VerificationContext.Provider value={{ verified, toggle, waveOrigin, setWaveOrigin }}>
      {children}
    </VerificationContext.Provider>
  );
}

function WaveOverlay() {
  const { verified, waveOrigin } = useVerification();

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      initial={false}
      animate={{
        clipPath: verified
          ? `circle(150% at ${waveOrigin.x}% ${waveOrigin.y}%)`
          : `circle(0% at ${waveOrigin.x}% ${waveOrigin.y}%)`,
      }}
      transition={{ duration: 0.95, ease: LUXURY_EASE }}
      style={{
        background:
          "radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.10), rgba(16, 185, 129, 0.05) 45%, transparent 75%)",
      }}
    />
  );
}

function VerifyToggle() {
  const { verified, toggle, setWaveOrigin } = useVerification();
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
      const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
      setWaveOrigin({ x, y });
    }
    toggle();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleClick}
      aria-pressed={verified}
      aria-label={verified ? "Verified state active. Press V to toggle." : "Verify skill. Press V to toggle."}
      className="relative mx-0.5 inline-flex h-[0.82em] w-[1.48em] cursor-pointer items-center rounded-full border p-[0.08em] align-middle transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      style={{
        borderColor: verified ? "#D4AF37" : "rgba(248, 247, 244, 0.35)",
        background: verified
          ? "linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%)"
          : "rgba(16, 46, 33, 0.9)",
      }}
    >
      <motion.span
        layout
        transition={{ type: "spring", ...SPRING_GENTLE }}
        className="flex h-[0.62em] w-[0.62em] items-center justify-center rounded-full shadow-md"
        style={{
          marginLeft: verified ? "auto" : "0",
          backgroundColor: verified ? "#091E15" : "#F8F7F4",
        }}
      >
        {verified && (
          <CheckCircle2 className="h-[0.42em] w-[0.42em] text-[#D4AF37]" strokeWidth={2.5} />
        )}
      </motion.span>
    </button>
  );
}

function KineticText({
  children,
  mouseX,
  mouseY,
  depth = 10,
}: {
  children: ReactNode;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  depth?: number;
}) {
  const x = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-depth, depth]),
    SPRING_GENTLE
  );
  const y = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-depth * 0.6, depth * 0.6]),
    SPRING_GENTLE
  );

  return (
    <motion.div style={{ x, y }}>
      {children}
    </motion.div>
  );
}

function StatsCard() {
  const { verified } = useVerification();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
      className="rounded-2xl p-5 backdrop-blur-md transition-all duration-500"
      style={{
        backgroundColor: "#102E21",
        border: "1px solid rgba(212, 175, 55, 0.18)",
        boxShadow: verified
          ? "0 20px 50px -15px rgba(212, 175, 55, 0.18)"
          : "0 18px 40px -18px rgba(0, 0, 0, 0.5)",
      }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="text-3xl font-extrabold tracking-tight text-[#F8F7F4]">
            50,000+
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[#D4AF37]">
            Focus Hours{" "}
            <span className="text-[#A3B8AE] font-normal">
              {verified ? "verified" : "logged"}
            </span>
          </p>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors"
          style={{
            backgroundColor: verified
              ? "rgba(212, 175, 55, 0.16)"
              : "rgba(255, 255, 255, 0.06)",
            color: verified ? "#F3E5AB" : "#A3B8AE",
          }}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          {verified ? "AI Audited" : "Press V"}
        </span>
      </div>
      <p className="mt-3 text-xs text-[#A3B8AE]">
        Across Zidd4You 30d, 90d &amp; 180d tracks
      </p>
    </motion.div>
  );
}

function StatusBadge() {
  const { verified } = useVerification();
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1000">
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", ...SPRING_GENTLE }}
        aria-label={flipped ? "Flip seal back" : "Inspect 50% Mastery Gate seal"}
        className="relative h-32 w-32 cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
      >
        {/* Front Wax Seal */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-full p-3 text-center shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            background: verified
              ? "radial-gradient(circle at 30% 30%, #F3E5AB 0%, #D4AF37 55%, #9B781C 100%)"
              : "radial-gradient(circle at 30% 30%, #163F2E 0%, #0D2B1E 70%, #091E15 100%)",
            border: "2px solid rgba(212, 175, 55, 0.55)",
          }}
        >
          <ZiddLogoMark size={30} />
          <span
            className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em]"
            style={{ color: verified ? "#091E15" : "#F3E5AB" }}
          >
            {verified ? "OFFICIALLY VERIFIED" : "LOCKED IN FOCUS"}
          </span>
          <span
            className="mt-0.5 text-[8px] font-semibold tracking-widest opacity-80"
            style={{ color: verified ? "#091E15" : "#A3B8AE" }}
          >
            PROOF OF WORK
          </span>
        </div>

        {/* Back Face */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-full p-3 text-center shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            backgroundColor: "#102E21",
            border: "2px solid #D4AF37",
          }}
        >
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#F3E5AB]">
            50% Mastery Gate
          </p>
          <p className="mt-1 text-[9px] leading-tight text-[#A3B8AE]">
            Every skill is verified by daily AI-graded proof-of-work before certification.
          </p>
          <span className="mt-1.5 text-[9px] font-bold uppercase tracking-wider text-[#D4AF37]">
            Back
          </span>
        </div>
      </motion.button>
    </div>
  );
}

function CredentialDialog({
  credential,
  onClose,
}: {
  credential: CredentialItem | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {credential && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091E15]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-dialog-title"
            className="w-full max-w-md rounded-3xl p-6 shadow-2xl"
            style={{
              backgroundColor: "#102E21",
              border: "1px solid rgba(212, 175, 55, 0.35)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                  Verified Credential • {credential.code}
                </p>
                <h3
                  id="credential-dialog-title"
                  className="mt-1 text-2xl font-extrabold text-[#F8F7F4]"
                >
                  {credential.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#A3B8AE]">
                  Issued to <strong className="text-[#F8F7F4]">{credential.recipient}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close credential preview"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 text-[#F8F7F4] hover:bg-[#0D2B1E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#091E15]/80 p-3.5 border border-[#D4AF37]/15">
                <p className="text-xs text-[#A3B8AE]">Focus Lock Hours</p>
                <p className="mt-1 text-xl font-extrabold text-[#F8F7F4]">{credential.hours}</p>
              </div>
              <div className="rounded-2xl bg-[#091E15]/80 p-3.5 border border-[#D4AF37]/15">
                <p className="text-xs text-[#A3B8AE]">Avg AI Gate Score</p>
                <p className="mt-1 text-xl font-extrabold text-[#D4AF37]">{credential.score}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A3B8AE]">
                Verified Competencies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {credential.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#D4AF37]/25 bg-[#091E15]/70 px-3 py-1 text-xs font-medium text-[#F3E5AB]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Link
                href="/signup"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-bold text-[#091E15]"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%)",
                }}
              >
                Earn This Credential
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CertificateStack({
  onSelect,
}: {
  onSelect: (cred: CredentialItem) => void;
}) {
  const { verified } = useVerification();
  const [order, setOrder] = useState<CredentialItem[]>(CREDENTIALS);

  const cycleTop = () => {
    setOrder((prev) => {
      const [first, ...rest] = prev;
      return first ? [...rest, first] : prev;
    });
  };

  return (
    <div className="relative h-[270px] w-full max-w-[380px] select-none">
      {order.map((cred, index) => {
        const isTop = index === 0;
        const offsetY = index * 14;
        const scale = 1 - index * 0.045;
        const opacity = 1 - index * 0.16;

        return (
          <motion.div
            key={cred.id}
            layout
            drag={isTop ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (isTop && Math.abs(info.offset.x) > 55) {
                cycleTop();
              }
            }}
            onClick={() => {
              if (isTop) onSelect(cred);
            }}
            animate={{
              y: offsetY,
              scale,
              opacity,
              zIndex: order.length - index,
            }}
            transition={{ type: "spring", ...SPRING_GENTLE }}
            className="absolute inset-x-0 top-0 cursor-pointer rounded-3xl p-6 shadow-2xl transition-[filter] duration-700"
            style={{
              backgroundColor: "#102E21",
              border: "1px solid rgba(212, 175, 55, 0.24)",
              filter: verified ? "grayscale(0%)" : "grayscale(75%)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {cred.code}
              </span>
              <span className="rounded-full bg-[#091E15]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#F3E5AB]">
                {cred.score} AI Score
              </span>
            </div>

            <h3 className="mt-4 text-xl font-extrabold text-[#F8F7F4]">{cred.title}</h3>
            <p className="mt-1 text-sm text-[#A3B8AE]">
              Graduate: <span className="text-[#F8F7F4]">{cred.recipient}</span> • {cred.hours}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {cred.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#D4AF37]/20 bg-[#091E15]/60 px-2.5 py-1 text-[11px] font-medium text-[#A3B8AE]"
                >
                  {skill}
                </span>
              ))}
            </div>

            {isTop && (
              <div className="mt-5 flex items-center justify-between text-[11px] text-[#A3B8AE]">
                <span>Drag card or click to inspect</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    cycleTop();
                  }}
                  className="font-semibold text-[#D4AF37] hover:underline"
                >
                  Next →
                </button>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

function TrustStrip() {
  const items = [
    "30-Day Master Sprint",
    "90-Day Intermediate Track",
    "180-Day Beginner Foundation",
    "50% AI Mastery Gate",
    "Verified Public Portfolio",
  ];

  return (
    <div
      className="mt-14 border-t pt-6"
      style={{ borderColor: "rgba(212, 175, 55, 0.14)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3B8AE]">
        {items.map((item) => (
          <span key={item} className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ZiddHero() {
  return (
    <VerificationProvider>
      <ZiddHeroInner />
    </VerificationProvider>
  );
}

function ZiddHeroInner() {
  const { verified } = useVerification();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCred, setSelectedCred] = useState<CredentialItem | null>(null);
  const [pointerPct, setPointerPct] = useState({ x: 50, y: 30 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    setPointerPct({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <div
      id="top"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#091E15] text-[#F8F7F4]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, #0D2B1E 0%, #091E15 70%)",
      }}
    >
      <WaveOverlay />

      {/* Ultra-faint architectural hairline grid that subtly illuminates near pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: `radial-gradient(420px circle at ${pointerPct.x}% ${pointerPct.y}%, black 20%, rgba(0,0,0,0.28) 70%, rgba(0,0,0,0.12) 100%)`,
          WebkitMaskImage: `radial-gradient(420px circle at ${pointerPct.x}% ${pointerPct.y}%, black 20%, rgba(0,0,0,0.28) 70%, rgba(0,0,0,0.12) 100%)`,
        }}
      />

      {/* Quiet-Luxury Navbar */}
      <header className="relative z-20 mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-2xl px-4 py-3 backdrop-blur-md"
          style={{
            backgroundColor: "rgba(16, 46, 33, 0.72)",
            border: "1px solid rgba(212, 175, 55, 0.16)",
          }}
        >
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#F8F7F4]"
          >
            <ZiddLogoMark size={34} />
            <span>
              Zidd<span className="text-[#D4AF37]">4</span>You
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#A3B8AE] transition-colors hover:text-[#F8F7F4]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/signup"
              className="inline-flex min-h-[44px] items-center rounded-full px-5 text-sm font-bold text-[#091E15] transition-transform hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%)",
              }}
            >
              Start Free
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/25 text-[#F8F7F4] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div
            className="mt-2 rounded-2xl p-4 md:hidden"
            style={{
              backgroundColor: "#102E21",
              border: "1px solid rgba(212, 175, 55, 0.2)",
            }}
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#F8F7F4] hover:bg-[#0D2B1E]"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-full text-base font-bold text-[#091E15]"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%)",
                }}
              >
                Start Free
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Kinetic Headline + VerifyToggle + CTAs */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F3E5AB]"
              style={{
                backgroundColor: "rgba(16, 46, 33, 0.85)",
                border: "1px solid rgba(212, 175, 55, 0.25)",
              }}
            >
              <Lock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              Zero-Skip Skill Mastery
            </motion.p>

            <KineticText mouseX={mouseX} mouseY={mouseY} depth={8}>
              <h1 className="mt-6 text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold leading-[1.03] tracking-tight text-[#F8F7F4]">
                <span className="block">Turn daily</span>
                <span className="block">zidd into</span>
                <span className="inline-flex items-center">
                  <VerifyToggle />
                  <span>fficial.</span>
                </span>
              </h1>
            </KineticText>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A3B8AE] sm:text-lg"
            >
              1 hour daily focus lock. Stacked penalties if you skip. AI-graded proof-of-work
              that turns your discipline into verified client-ready credentials.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: LUXURY_EASE }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                href="/signup"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 text-base font-bold text-[#091E15] shadow-lg transition-transform hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F3E5AB 100%)",
                }}
              >
                Start Your 30-Day Zidd
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#102E21]/60 px-7 text-base font-semibold text-[#F8F7F4] transition hover:border-[#D4AF37]"
              >
                See how it works
              </a>
            </motion.div>

            <p className="mt-4 text-xs text-[#A3B8AE]">
              Tip: Toggle the <span className="font-semibold text-[#F3E5AB]">gold switch</span> in{" "}
              <em>official.</em> or press <kbd className="rounded border border-[#D4AF37]/30 px-1.5 py-0.5 text-[11px] text-[#F3E5AB]">V</kbd> to preview verified proof-of-work.
            </p>
          </div>

          {/* Right Column: Stats + Certificate Stack + Flippable Wax Seal */}
          <div className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end">
            <div className="flex w-full max-w-[380px] items-center justify-between gap-4">
              <div className="flex-1">
                <StatsCard />
              </div>
              <div className="shrink-0">
                <StatusBadge />
              </div>
            </div>

            <CertificateStack onSelect={setSelectedCred} />

            <div className="flex w-full max-w-[380px] items-center justify-between px-1 text-xs text-[#A3B8AE]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                {verified ? "Color & credential seal active" : "Monochrome until verified"}
              </span>
              <Link href="/login" className="font-semibold text-[#F3E5AB] hover:underline">
                Member Sign In →
              </Link>
            </div>
          </div>
        </div>

        <TrustStrip />
      </div>

      <CredentialDialog credential={selectedCred} onClose={() => setSelectedCred(null)} />
    </div>
  );
}
