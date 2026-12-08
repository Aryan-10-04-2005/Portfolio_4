import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Mail,
  Check,
} from "lucide-react";

const DEFAULT_PORTRAIT =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85";

const PROJECTS = [
  {
    title: "Interactive UI Component Library",
    category: "React • Tailwind • Motion",
    year: "2026",
    description:
      "Accessible, zero-dependency animated primitives with spring physics, keyboard navigation, and editorial design tokens.",
    tags: ["React 19", "Tailwind CSS", "A11y"],
  },
  {
    title: "Real-Time Analytics Dashboard",
    category: "TypeScript • React • REST API",
    year: "2026",
    description:
      "Responsive KPI workspace featuring live stream filtering, custom SVG data visualizations, and sub-50ms state updates.",
    tags: ["TypeScript", "Recharts", "WebSockets"],
  },
  {
    title: "Creative Studio Landing Page",
    category: "HTML5 • Parallax • CSS Grid",
    year: "2025",
    description:
      "Editorial layout featuring scroll-triggered typography reveals, custom cursor masking, and smooth layered imagery.",
    tags: ["CSS Grid", "60fps Motion", "UI/UX"],
  },
];

const SKILLS = [
  "React.js",
  "JavaScript (ES6+)",
  "TypeScript",
  "Tailwind CSS",
  "HTML5 & CSS3",
  "Framer Motion",
  "Git & GitHub",
  "Responsive Design",
  "REST APIs",
  "Vite",
];

export default function App() {
  const headlineText = "FRONTEND";
  const [brandName, setBrandName] = useState("ALEX CHEN");
  const [is3DExploded, setIs3DExploded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Smooth spring parallax state via refs + requestAnimationFrame for 60fps performance
  const heroRef = useRef(null);
  const layer1Ref = useRef(null); // z-0: Deep ambient glow + grid + oversized '01'
  const layer2Ref = useRef(null); // z-10: Giant solid headline
  const layer3Ref = useRef(null); // z-15: Rear geometric ring & tech badge
  const layer4Ref = useRef(null); // z-20: Monochrome PNG portrait cutout
  const layer5Ref = useRef(null); // z-30: Hollow stroke duplicate headline
  const layer6Ref = useRef(null); // z-40: Foreground glass telemetry & caption

  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // Inject Google Fonts ('Playfair Display', 'Anton', 'Inter') dynamically
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;900&family=Playfair+Display:ital,wght@0,500;0,600;1,400&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  // Track scroll progress for 3D Exploded Glass Stack transition
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = window.innerHeight * 0.9;
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 60fps Spring-Damped Animation Loop for all 6 Z-Index Spatial Layers
  useEffect(() => {
    const damping = 0.085;

    const animate = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * damping;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * damping;

      const x = currentPos.current.x;
      const y = currentPos.current.y;

      // Layer 1 (z-0, deepest): Slowest ambient shift
      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${x * -14}px, ${y * -10}px, 0)`;
      }
      // Layer 2 (z-10): Giant solid headline behind portrait
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${x * -38}px, ${y * -18}px, 0)`;
      }
      // Layer 3 (z-15): Rear geometric framing ring & editorial badge
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(${x * -24}px, ${y * 16}px, 0) rotate(${x * 5}deg)`;
      }
      // Layer 4 (z-20): Portrait cutout moves in counter-direction for 3D pivot
      if (layer4Ref.current) {
        layer4Ref.current.style.transform = `translate3d(${x * 26}px, ${y * 14}px, 0)`;
      }
      // Layer 5 (z-30): Hollow stroke text passes faster over portrait face/chest
      if (layer5Ref.current) {
        layer5Ref.current.style.transform = `translate3d(${x * -54}px, ${y * -26}px, 0)`;
      }
      // Layer 6 (z-40, foreground): Fastest parallax movement for floating telemetry & caption
      if (layer6Ref.current) {
        layer6Ref.current.style.transform = `translate3d(${x * 64}px, ${y * 32}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    targetPos.current = { x: normX, y: normY };
  };

  const handleTouchMove = (e) => {
    if (!heroRef.current || !e.touches[0]) return;
    const rect = heroRef.current.getBoundingClientRect();
    const normX = (e.touches[0].clientX - rect.left) / rect.width - 0.5;
    const normY = (e.touches[0].clientY - rect.top) / rect.height - 0.5;
    targetPos.current = { x: normX, y: normY };
  };

  const handlePointerLeave = () => {
    targetPos.current = { x: 0, y: 0 };
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("hello@frontend-dev.io");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  // Compute 3D perspective explosion factor from either scroll or the toggle button
  const explodeFactor = is3DExploded ? 1 : scrollProgress;
  const isExploding = explodeFactor > 0.04;

  return (
    <div
      className="min-h-screen bg-[#ECECE9] text-[#111111] selection:bg-[#1E6BFF] selection:text-white [overflow-x:clip] relative"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Embedded Editorial Typography, Architectural Grid & 3D Glass Styles */}
      <style>{`
        .font-editorial {
          font-family: 'Playfair Display', Georgia, serif;
        }
        .font-display-heavy {
          font-family: 'Anton', Impact, sans-serif;
        }
        .architectural-grid {
          background-image:
            linear-gradient(to right, #d4d4d0 1px, transparent 1px),
            linear-gradient(to bottom, #d4d4d0 1px, transparent 1px);
          background-size: 120px 120px;
        }
        .stroke-light {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.92);
        }
        .portrait-cutout-mask {
          -webkit-mask-image: radial-gradient(ellipse 68% 82% at 50% 44%, black 56%, transparent 96%);
          mask-image: radial-gradient(ellipse 68% 82% at 50% 44%, black 56%, transparent 96%);
        }
        .perspective-stage {
          perspective: 1400px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .glass-slab {
          background: linear-gradient(135deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 100%);
          box-shadow:
            0 25px 50px -12px rgba(0, 0, 0, 0.55),
            inset 0 1px 1px rgba(255, 255, 255, 0.65),
            inset 0 -1px 1px rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }
      `}</style>

      {/* Subtle Architectural Grid Lines */}
      <div className="pointer-events-none fixed inset-0 architectural-grid opacity-45 z-0" />

      {/* Top Navigation Bar */}
      <header
        className={`relative z-40 flex items-center justify-between px-6 py-6 md:px-14 transition-colors duration-500 ${
          isExploding ? "text-white" : "text-[#111111]"
        }`}
      >
        <div className="flex items-center gap-2">
          <input
            aria-label="Edit brand name"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className={`bg-transparent text-xs font-bold tracking-[0.22em] uppercase focus:outline-none focus:border-b focus:border-[#1E6BFF] w-36 ${
              isExploding ? "text-white" : "text-[#111111]"
            }`}
          />
        </div>

        <nav
          className={`flex max-w-[62%] items-center gap-4 overflow-x-auto whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.12em] md:max-w-none md:gap-9 md:text-xs md:tracking-[0.18em] transition-colors ${
            isExploding ? "text-neutral-300" : "text-neutral-600"
          }`}
        >
          <a href="#home" className="hover:text-[#1E6BFF] transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-[#1E6BFF] transition-colors">
            About Me
          </a>
          <a href="#skills" className="hover:text-[#1E6BFF] transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#1E6BFF] transition-colors">
            Projects
          </a>
          <a href="#education" className="hover:text-[#1E6BFF] transition-colors">
            Education
          </a>
          <a href="#contact" className="hover:text-[#1E6BFF] transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIs3DExploded(!is3DExploded)}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider border transition-all ${
              isExploding
                ? "border-white/40 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
                : "border-neutral-900/20 bg-white/80 text-neutral-900 hover:border-neutral-900"
            }`}
          >
            {is3DExploded ? "Exit 3D Stack" : "Explode 3D"}
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:opacity-75 transition-opacity"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:opacity-75 transition-opacity"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
        </div>
      </header>

      {/* Main Hero Interactive Stage with 3D Exploding Glass Planes */}
      <div id="home" className="relative min-h-[145vh] scroll-mt-24">
        <main
          ref={heroRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onMouseLeave={handlePointerLeave}
          className="sticky top-0 z-10 flex items-center px-6 md:px-14 pt-2 pb-12 min-h-screen overflow-hidden perspective-stage"
        >
          {/* Vibrant Blue-Magenta-Amber 3D Studio Backdrop (Revealed on Scroll or 3D Toggle) */}
          <div
            aria-hidden="true"
            style={{ opacity: explodeFactor }}
            className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 bg-[#070913]"
          >
            <div className="absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/55 blur-[130px]" />
            <div className="absolute left-1/3 bottom-0 h-[460px] w-[460px] rounded-full bg-fuchsia-500/45 blur-[130px]" />
            <div className="absolute -right-20 top-1/3 h-[520px] w-[520px] rounded-full bg-amber-400/50 blur-[130px]" />
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
                backgroundSize: "80px 80px",
              }}
            />
          </div>

          {/* 3D Tilted Container (Clean Positive X-Axis Tilt & Forward +Z Layer Stack) */}
          <div
            style={{
              transform: `rotateX(${explodeFactor * 84}deg) scale(${
                1 - explodeFactor * 0.14
              }) translateY(${explodeFactor * 35}px)`,
            }}
            className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 items-center gap-8 preserve-3d transition-transform duration-150 ease-out"
          >
            {/* Base Frosted Glass Slab Underneath the Entire Hero */}
            <div
              aria-hidden="true"
              style={{
                opacity: explodeFactor,
                transform: `translateZ(${explodeFactor * 0}px)`,
              }}
              className="pointer-events-none absolute -inset-8 rounded-3xl border-b-4 border-x border-t border-white/60 glass-slab"
            />

            {/* Left Column: Editorial Introduction (Elevates as a Floating Glass Card in +Z) */}
            <div
              style={{
                transform: `translateZ(${explodeFactor * 140}px)`,
              }}
              className={`relative z-40 lg:col-span-4 flex flex-col items-start space-y-5 p-6 rounded-2xl transition-all duration-300 preserve-3d ${
                isExploding
                  ? "glass-slab border-b-4 border-white/65 text-white"
                  : "bg-transparent text-[#111111]"
              }`}
            >
              <h2
                className={`font-editorial text-4xl sm:text-5xl xl:text-[3.35rem] leading-[1.06] tracking-tight ${
                  isExploding ? "text-white" : "text-[#111111]"
                }`}
              >
                I’m a frontend <br />
                web <br />
                designe<span className="text-[#1E6BFF]">r</span>
              </h2>

              <p
                className={`max-w-xs text-xs sm:text-sm leading-relaxed ${
                  isExploding ? "text-neutral-200" : "text-neutral-600"
                }`}
              >
                I build responsive, interactive web experiences with clean React
                architecture, sharp typography, and purposeful motion.
              </p>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded bg-[#1E6BFF] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-md shadow-blue-600/30 hover:bg-blue-700 transition-all"
              >
                Let&apos;s Work
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Right Column: The 6-Layer Z-Index Spatial Parallax Stage */}
            <div className="relative lg:col-span-8 h-[460px] sm:h-[550px] md:h-[620px] flex items-center justify-center select-none preserve-3d">
              {/* LAYER 1 (z-0, base): Subtle Ambient Radial Glow + Coordinate Grid & Giant '01' */}
              <div
                style={{ transform: `translateZ(${explodeFactor * 40}px)` }}
                className="pointer-events-none absolute inset-0 z-0 preserve-3d"
              >
                <div
                  ref={layer1Ref}
                  aria-hidden="true"
                  className={`w-full h-full flex items-center justify-center will-change-transform rounded-2xl ${
                    isExploding ? "glass-slab border-b-4 border-white/55" : ""
                  }`}
                >
                  <div className="absolute h-80 w-80 sm:h-[430px] sm:w-[430px] rounded-full bg-gradient-to-tr from-blue-500/20 via-fuchsia-400/20 to-amber-300/40 blur-2xl" />
                  <div className="absolute inset-6 rounded-2xl border border-dashed border-neutral-400/50" />
                  <span
                    className={`font-editorial italic text-[11rem] sm:text-[15rem] font-semibold -translate-x-24 -translate-y-20 ${
                      isExploding ? "text-white/25" : "text-neutral-300/65"
                    }`}
                  >
                    01
                  </span>
                </div>
              </div>

              {/* LAYER 2 (z-10): Giant Solid Condensed Typography BEHIND Portrait */}
              <div
                style={{ transform: `translateZ(${explodeFactor * 110}px)` }}
                className="pointer-events-none absolute inset-0 z-10 preserve-3d"
              >
                <div
                  ref={layer2Ref}
                  className="w-full h-full flex items-center justify-center will-change-transform"
                >
                  <h1
                    className={`font-display-heavy uppercase leading-none tracking-[-0.02em] transition-colors text-[22vw] lg:text-[14.2rem] ${
                      isExploding ? "text-white/95" : "text-[#111111]"
                    }`}
                  >
                    {headlineText}
                  </h1>
                </div>
              </div>

              {/* LAYER 3 (z-15): Floating Rear Geometric Framing Ring & Editorial Badge */}
              <div
                style={{ transform: `translateZ(${explodeFactor * 180}px)` }}
                className="pointer-events-none absolute inset-0 z-[15] preserve-3d"
              >
                <div
                  ref={layer3Ref}
                  aria-hidden="true"
                  className={`w-full h-full flex items-center justify-center will-change-transform rounded-2xl ${
                    isExploding ? "border-b-4 border-white/45 bg-white/10" : ""
                  }`}
                >
                  <div
                    className={`relative h-[300px] w-[300px] sm:h-[390px] sm:w-[390px] rounded-full border flex items-start justify-end ${
                      isExploding ? "border-white/45" : "border-neutral-900/20"
                    }`}
                  >
                    <div className="mt-8 -mr-4 sm:-mr-10 rounded-full border border-neutral-900/25 bg-[#F5F5F2]/90 backdrop-blur-sm px-3.5 py-1.5 shadow-sm">
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-800">
                        B.TECH • REACT • UI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* LAYER 4 (z-20): High-Contrast Monochrome Portrait Cutout */}
              <div
                style={{ transform: `translateZ(${explodeFactor * 250}px)` }}
                className="pointer-events-none relative z-20 h-full w-full preserve-3d"
              >
                <div
                  ref={layer4Ref}
                  className="h-full w-full flex items-end justify-center will-change-transform"
                >
                  <img
                    src={DEFAULT_PORTRAIT}
                    alt="Frontend Developer Portrait"
                    className="h-[92%] w-auto max-w-[90%] object-contain grayscale contrast-125 brightness-105 drop-shadow-[0_24px_32px_rgba(0,0,0,0.35)] portrait-cutout-mask"
                  />
                </div>
              </div>

              {/* LAYER 5 (z-30): Duplicate Hollow Stroke Typography OVER Portrait Face/Chest */}
              <div
                style={{ transform: `translateZ(${explodeFactor * 320}px)` }}
                className="pointer-events-none absolute inset-0 z-30 preserve-3d"
              >
                <div
                  ref={layer5Ref}
                  aria-hidden="true"
                  className={`w-full h-full flex items-center justify-center will-change-transform rounded-2xl ${
                    isExploding ? "glass-slab border-b-4 border-white/75" : ""
                  }`}
                >
                  <span className="font-display-heavy uppercase leading-none tracking-[-0.02em] stroke-light text-[22vw] lg:text-[14.2rem]">
                    {headlineText}
                  </span>
                </div>
              </div>

              {/* LAYER 6 (z-40, foreground): Floating Glassmorphic Telemetry Micro-Cards & Caption */}
              <div
                style={{ transform: `translateZ(${explodeFactor * 390}px)` }}
                className="pointer-events-none absolute inset-0 z-40 preserve-3d"
              >
                <div ref={layer6Ref} className="w-full h-full will-change-transform">
                  {/* Top-left floating glass badge */}
                  <div className="absolute top-6 left-2 sm:left-8 rounded-lg border border-white/70 bg-white/80 backdrop-blur-md px-3 py-2 shadow-lg">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-neutral-900">
                        AVAILABLE FOR HIRE
                      </span>
                    </div>
                  </div>

                  {/* Bottom-right floating editorial caption */}
                  <div className="absolute bottom-5 right-2 sm:right-6 text-right rounded-lg border border-white/70 bg-white/80 backdrop-blur-md px-3.5 py-2 shadow-lg">
                    <p className="text-sm sm:text-base font-medium leading-tight text-[#111111]">
                      that impacts <br />
                      <span className="font-editorial italic font-normal text-neutral-700">
                        user experience
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Hint Pill at Bottom of Sticky Stage */}
          <div
            style={{ opacity: 1 - explodeFactor * 0.8 }}
            className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 rounded-full border border-neutral-400/50 bg-white/75 backdrop-blur-md px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-700"
          >
            <span>Scroll to Explode 3D Glass Stack</span>
          </div>
        </main>
      </div>

      {/* Vertical Left Side Rail */}
      <div className="hidden xl:flex fixed left-5 bottom-12 z-40 items-center gap-3 [writing-mode:vertical-rl] rotate-180 text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-500">
        <span>B.TECH • FRONTEND ENGINEER</span>
      </div>

      {/* SECTION 01: SELECTED PROJECTS (3D Floating Glass Bento Stage) */}
      <section
        id="projects"
        className="relative z-20 overflow-hidden bg-[#070913] text-white py-28 border-t border-white/15"
        style={{ scrollMarginTop: "96px" }}
      >
        {/* Matching Blue-Pink-Amber Studio Glow Behind Floating Glass Cards */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-blue-600/45 blur-[120px]" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-fuchsia-500/35 blur-[130px]" />
          <div className="absolute -right-16 bottom-10 h-96 w-96 rounded-full bg-amber-400/40 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-400 mb-2">
                01 / Selected Projects
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl tracking-tight text-white">
                Featured Work
              </h2>
            </div>
            <p className="max-w-sm text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Floating glass project modules engineered with clean React
              architecture, motion choreography, and responsive UX.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 perspective-stage">
            {PROJECTS.map((project, index) => (
              <article
                key={index}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/35 glass-slab p-7 transition-all duration-500 hover:-translate-y-3 hover:border-white/80 hover:shadow-[0_30px_60px_-15px_rgba(56,189,248,0.35)]"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-neutral-300 mb-6">
                    <span>{project.category}</span>
                    <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-white">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight mb-3 text-white group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-neutral-200/90 mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded border border-white/20 bg-white/10 text-neutral-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-sky-300 transition-colors"
                  >
                    Case Study
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: CORE FRONTEND STACK */}
      <section
        id="skills"
        className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-14 border-t border-neutral-300"
        style={{ scrollMarginTop: "96px" }}
      >
        <div id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-24">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-500 mb-2">
              02 / About Me
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl tracking-tight mb-4">
              About Me
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Focused on writing maintainable, accessible UI code with modern
              React patterns, fluid responsive grids, and subtle micro-interactions.
            </p>
          </div>

          <div className="lg:col-span-7 pt-2">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-500 mb-4">
              Core Skills
            </p>
            <div className="flex flex-wrap gap-3">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-neutral-400/80 bg-white/75 px-4 py-2 text-xs font-semibold tracking-wide text-neutral-800 hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: EDUCATION */}
      <section
        id="education"
        className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-14 border-t border-neutral-300"
        style={{ scrollMarginTop: "96px" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-500 mb-2">
              03 / Education
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl tracking-tight mb-4">
              Computer Science &amp; Engineering
            </h2>
          </div>
          <div className="lg:col-span-7 rounded-2xl border border-neutral-300 bg-white/70 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E6BFF] mb-3">
              Bachelor&apos;s Degree
            </p>
            <h3 className="text-xl font-bold mb-2">Gandhi Engineering College, Odisha</h3>
            <p className="text-sm leading-relaxed text-neutral-600">
              Built a strong foundation in software development, web technologies,
              programming fundamentals, and collaborative engineering projects.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04: CONTACT FOOTER */}
      <footer
        id="contact"
        className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-14 border-t border-neutral-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8"
        style={{ scrollMarginTop: "96px" }}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-500 mb-2">
            04 / Next Steps
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl tracking-tight text-[#111111]">
            Let’s build something sharp.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:hello@frontend-dev.io"
            className="inline-flex items-center gap-2 rounded bg-[#111111] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#1E6BFF] transition-colors"
          >
            <Mail className="w-4 h-4" />
            Send an Email
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded border border-neutral-400 bg-white/80 px-4 py-3.5 text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:border-[#111111] transition-colors"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                Copied!
              </>
            ) : (
              "Copy Email"
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}