import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ClickEffect from "./ClickEffect";
import CustomCursor from "./CustomCursor";
import FloatingParticles from "./FloatingParticles";
import MagneticButton from "./MagneticButton";
import ProjectTile, { type Project } from "./ProjectTile";
import Viewer from "./Viewer";

/* ─── Video Assets ──────────────────────────────── */
const HERO_VIDEO =
  "https://videos.pexels.com/video-files/36703282/15557411_1920_1080_30fps.mp4";

const projects: Project[] = [
  {
    title: "Aether One",
    type: "Brand Film",
    video: "https://videos.pexels.com/video-files/35284293/14948017_1920_1080_30fps.mp4",
    color: "#7dd3fc",
  },
  {
    title: "Prism Pulse",
    type: "Motion Identity",
    video: "https://videos.pexels.com/video-files/12920706/12920706-hd_1920_1080_30fps.mp4",
    color: "#c4b5fd",
  },
  {
    title: "Noir Interface",
    type: "UI Motion",
    video: "https://videos.pexels.com/video-files/30133176/12921696_1920_1080_30fps.mp4",
    color: "#67e8f9",
  },
  {
    title: "Liquid Light",
    type: "Title Design",
    video: "https://videos.pexels.com/video-files/33358592/14204031_1920_1080_30fps.mp4",
    color: "#a78bfa",
  },
  {
    title: "Halo System",
    type: "Product Visual",
    video: "https://videos.pexels.com/video-files/32993157/14061254_1920_1080_30fps.mp4",
    color: "#7dd3fc",
  },
  {
    title: "Signal Bloom",
    type: "Show Package",
    video: "https://videos.pexels.com/video-files/29352532/12649331_1920_1080_30fps.mp4",
    color: "#c4b5fd",
  },
  {
    title: "Midnight Launch",
    type: "Launch Teaser",
    video: "https://videos.pexels.com/video-files/35552817/15063207_3840_2160_25fps.mp4",
    color: "#67e8f9",
  },
  {
    title: "Chromatic Drift",
    type: "Concert Visual",
    video: "https://videos.pexels.com/video-files/35284293/14948017_1920_1080_30fps.mp4",
    color: "#f0abfc",
  },
];

const stats = [
  { label: "Projects Delivered", value: "120+" },
  { label: "Awards Won", value: "14" },
  { label: "Years of Craft", value: "8+" },
  { label: "Happy Clients", value: "60+" },
];

const services = [
  {
    icon: "✦",
    title: "Motion Design",
    desc: "Brand films, UI animations, and kinetic typography that move with purpose.",
  },
  {
    icon: "◆",
    title: "Video Editing",
    desc: "Cinematic cuts, pacing, and post-production with editorial precision.",
  },
  {
    icon: "●",
    title: "Visual Effects",
    desc: "Compositing, particle systems, and subtle environmental VFX.",
  },
  {
    icon: "▲",
    title: "3D Motion",
    desc: "Lightweight 3D elements, product renders, and abstract forms.",
  },
];

/* ─── App ───────────────────────────────────────── */
export default function App() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.25,
  });

  const heroScale = useTransform(smoothProgress, [0, 0.35], [1, 1.15]);
  const heroY = useTransform(smoothProgress, [0, 0.35], [0, 100]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.22], [1, 0]);
  const orbY = useTransform(smoothProgress, [0, 1], [0, -260]);

  const [heroLoaded, setHeroLoaded] = useState(false);
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [feedbackPulse, setFeedbackPulse] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const triggerFeedback = useCallback(() => {
    setFeedbackPulse(true);
    setTimeout(() => setFeedbackPulse(false), 160);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
      setParallax({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 24,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.div
      animate={{
        scale: feedbackPulse ? 0.998 : 1,
        filter: feedbackPulse ? "blur(0.4px)" : "blur(0px)",
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className="relative min-h-screen bg-[#030108] text-white"
    >
      <ClickEffect soundEnabled={soundEnabled} onFeedback={triggerFeedback} />
      <CustomCursor x={cursor.x} y={cursor.y} hovered={isHovering} />

      {/* ─── Progress Bar ─── */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left"
        style={{
          scaleX: smoothProgress,
          background:
            "linear-gradient(90deg, rgba(125,211,252,0.8), rgba(139,92,246,0.8))",
        }}
      />

      {/* ─── Navigation ─── */}
      <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6">
        <motion.nav
          initial={{ y: -30, opacity: 0, filter: "blur(12px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/[0.07] bg-black/30 px-5 py-3 shadow-[0_12px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
        >
          <a
            href="#hero"
            className="font-display text-sm font-semibold tracking-[0.28em] text-white"
            onPointerEnter={() => setIsHovering(true)}
            onPointerLeave={() => setIsHovering(false)}
          >
            VARUN M
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 text-[0.68rem] uppercase tracking-[0.22em] text-white/50 md:flex">
            {["showreel", "services", "about", "contact"].map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                onPointerEnter={() => setIsHovering(true)}
                onPointerLeave={() => setIsHovering(false)}
                className="cursor-none transition-colors duration-200 hover:text-cyan-200"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSoundEnabled((v) => !v)}
              onPointerEnter={() => setIsHovering(true)}
              onPointerLeave={() => setIsHovering(false)}
              className="cursor-none rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[0.65rem] uppercase tracking-[0.15em] text-white/60 transition-all duration-200 hover:border-cyan-200/30 hover:text-white"
            >
              {soundEnabled ? "♪ On" : "♪ Off"}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="cursor-none rounded-lg border border-white/[0.08] bg-white/[0.04] p-2.5 md:hidden"
            >
              <div className="flex flex-col gap-1">
                <span className={`h-[1.5px] w-4 bg-white/70 transition-transform duration-200 ${mobileMenuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
                <span className={`h-[1.5px] w-4 bg-white/70 transition-opacity duration-200 ${mobileMenuOpen ? "opacity-0" : ""}`} />
                <span className={`h-[1.5px] w-4 bg-white/70 transition-transform duration-200 ${mobileMenuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </motion.nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-2xl border border-white/[0.07] bg-black/80 p-6 backdrop-blur-2xl md:hidden"
          >
            {["showreel", "services", "about", "contact"].map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className="block w-full py-3 text-left text-sm uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-cyan-200"
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </header>

      {/* ─── HERO ─── */}
      <section
        id="hero"
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        {/* Background video */}
        <motion.video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setHeroLoaded(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: heroLoaded ? 0.55 : 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          style={{ scale: heroScale, y: heroY, x: parallax.x * -0.2 }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          src={HERO_VIDEO}
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030108]/30 via-[#030108]/60 to-[#030108]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(99,102,241,0.08),transparent_50%)]" />
        <div className="grain-overlay" />

        {/* Floating particles */}
        <FloatingParticles count={24} />

        {/* Ambient cursor light */}
        <motion.div
          style={{ x: parallax.x * 1.2, y: parallax.y * 1.2 }}
          className="pointer-events-none absolute h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(125,211,252,0.1),rgba(99,102,241,0.05)_38%,transparent_65%)] blur-3xl will-change-transform"
        />

        {/* Floating 3D orb */}
        <motion.div
          style={{ y: orbY, x: parallax.x * 0.5, rotateZ: parallax.x * 0.3 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute right-[6vw] top-[20vh] hidden h-44 w-44 rounded-[42%] border border-cyan-100/10 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.5),rgba(125,211,252,0.15)_22%,rgba(99,102,241,0.1)_48%,transparent_72%)] shadow-[0_0_140px_rgba(96,165,250,0.24)] md:block"
        />

        {/* Light streaks */}
        <motion.span
          animate={{ y: [-14, 18, -14], opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-[14%] top-[30%] h-px w-28 rotate-[-25deg] rounded-full bg-gradient-to-r from-transparent via-cyan-100/50 to-transparent"
        />
        <motion.span
          animate={{ y: [12, -20, 12], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-[28%] right-[16%] h-px w-36 rotate-[-16deg] rounded-full bg-gradient-to-r from-transparent via-violet-200/35 to-transparent"
        />
        <motion.span
          animate={{ y: [-10, 14, -10], opacity: [0.08, 0.3, 0.08] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="pointer-events-none absolute left-[55%] top-[18%] h-px w-20 rotate-[35deg] rounded-full bg-gradient-to-r from-transparent via-cyan-100/30 to-transparent"
        />

        {/* Hero content */}
        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 42, filter: "blur(20px)", scale: 0.92 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
              className="mb-6 text-[0.7rem] uppercase tracking-[0.6em] text-cyan-200/70 sm:text-xs"
            >
              Motion Graphics Artist & Video Editor
            </motion.p>

            <h1 className="font-display text-[3.2rem] font-bold leading-[0.92] tracking-[-0.06em] text-white sm:text-7xl md:text-8xl lg:text-[7.5rem]">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                className="block"
              >
                VARUN M
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
              className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg"
            >
              Crafting motion that performs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.0 }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <MagneticButton
                onClick={() => scrollTo("showreel")}
                onHoverStart={() => setIsHovering(true)}
                onHoverEnd={() => setIsHovering(false)}
              >
                View Showreel
              </MagneticButton>
              <MagneticButton
                variant="secondary"
                onClick={() => scrollTo("contact")}
                onHoverStart={() => setIsHovering(true)}
                onHoverEnd={() => setIsHovering(false)}
              >
                Start a Project
              </MagneticButton>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="scroll-indicator absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[0.6rem] uppercase tracking-[0.3em] text-white/30">Scroll</span>
            <div className="h-9 w-[1px] bg-gradient-to-b from-white/30 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ─── SHOWREEL ─── */}
      <section id="showreel" className="relative px-5 py-24 sm:px-8 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(59,130,246,0.1),transparent_36%),radial-gradient(circle_at_85%_50%,rgba(168,85,247,0.08),transparent_38%)]" />
        <div className="grain-overlay opacity-[0.04]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 36, filter: "blur(14px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <p className="mb-4 text-[0.65rem] uppercase tracking-[0.4em] text-cyan-200/50">
              Selected Work
            </p>
            <h2 className="font-display max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl md:text-6xl">
              Cinematic stories shaped
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-violet-300"> frame by frame.</span>
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, i) => (
              <ProjectTile
                key={project.title}
                project={project}
                index={i}
                onOpen={() => setActiveProject(project)}
                onHoverStart={() => setIsHovering(true)}
                onHoverEnd={() => setIsHovering(false)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.06),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 36, filter: "blur(14px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 text-center"
          >
            <p className="mb-4 text-[0.65rem] uppercase tracking-[0.4em] text-violet-200/50">
              Services
            </p>
            <h2 className="font-display mx-auto max-w-2xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Precision tools for
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-cyan-200"> visual storytelling.</span>
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 34, filter: "blur(14px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                onPointerEnter={() => setIsHovering(true)}
                onPointerLeave={() => setIsHovering(false)}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-[250ms] hover:border-cyan-200/25 hover:bg-white/[0.04] hover:shadow-[0_24px_80px_rgba(56,189,248,0.06)]"
              >
                <span className="mb-5 block text-2xl text-cyan-200/60 transition-colors duration-200 group-hover:text-cyan-200">
                  {s.icon}
                </span>
                <h3 className="font-display mb-2 text-lg font-semibold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/40">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT / CRAFT ─── */}
      <section id="about" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30, filter: "blur(16px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 text-[0.65rem] uppercase tracking-[0.4em] text-violet-200/50">
              About
            </p>
            <h2 className="font-display mb-6 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Built on restraint,
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-violet-300"> driven by feeling.</span>
            </h2>
            <p className="mb-5 text-base leading-relaxed text-white/45">
              Varun crafts motion systems that feel calm, tactile, and intentional — elegant transitions, precise editorial pacing, and atmosphere that supports the visual story without overshadowing it.
            </p>
            <p className="text-base leading-relaxed text-white/45">
              Every project starts with understanding the emotion, then building the visual language frame by frame. The result: motion that sells, not just moves.
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="text-center sm:text-left"
                >
                  <div className="font-display text-2xl font-bold text-cyan-200 sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-white/35">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Glassmorphic card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, filter: "blur(18px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-[460px] overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.03] shadow-[0_50px_180px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(125,211,252,0.22),transparent_28%),radial-gradient(circle_at_72%_72%,rgba(168,85,247,0.18),transparent_32%)]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-[40%] border border-cyan-100/10 bg-white/[0.02] shadow-[0_0_100px_rgba(125,211,252,0.12)]"
            />
            <motion.div
              animate={{
                y: [-18, 20, -18],
                x: [-8, 12, -8],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[15%] top-[20%] h-32 w-32 rounded-full bg-cyan-200/6 blur-xl"
            />
            <motion.div
              animate={{
                y: [14, -16, 14],
                x: [6, -10, 6],
              }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[18%] bottom-[22%] h-24 w-24 rounded-full bg-violet-300/8 blur-xl"
            />

            <div className="relative z-10 flex h-full min-h-[460px] flex-col justify-end p-8 sm:p-10">
              <blockquote className="font-display max-w-md text-xl font-medium leading-snug tracking-[-0.02em] text-white/80 sm:text-2xl">
                "Every frame is a decision. I make the ones that feel inevitable."
              </blockquote>
              <p className="mt-4 text-sm text-white/35">— Varun M</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(99,102,241,0.06),transparent_42%)]" />

        <motion.div
          initial={{ opacity: 0, y: 36, filter: "blur(18px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-4xl text-center"
        >
          <p className="mb-5 text-[0.65rem] uppercase tracking-[0.4em] text-cyan-200/50">
            Commissions {currentYear}
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] sm:text-6xl md:text-7xl">
            Bring cinematic motion into your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-violet-300"> next launch.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/42">
            Currently accepting select projects for {currentYear}. Let's craft something that resonates.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
            >
              hello@varunmotion.studio
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
            >
              View on Behance
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/[0.05] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-white/25">
            © {currentYear} Varun M. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/25">
            <a
              href="#"
              onPointerEnter={() => setIsHovering(true)}
              onPointerLeave={() => setIsHovering(false)}
              className="cursor-none transition-colors hover:text-cyan-200/60"
            >
              Instagram
            </a>
            <a
              href="#"
              onPointerEnter={() => setIsHovering(true)}
              onPointerLeave={() => setIsHovering(false)}
              className="cursor-none transition-colors hover:text-cyan-200/60"
            >
              Behance
            </a>
            <a
              href="#"
              onPointerEnter={() => setIsHovering(true)}
              onPointerLeave={() => setIsHovering(false)}
              className="cursor-none transition-colors hover:text-cyan-200/60"
            >
              Vimeo
            </a>
            <a
              href="#"
              onPointerEnter={() => setIsHovering(true)}
              onPointerLeave={() => setIsHovering(false)}
              className="cursor-none transition-colors hover:text-cyan-200/60"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* ─── Viewer ─── */}
      <Viewer project={activeProject} onClose={() => setActiveProject(null)} />
    </motion.div>
  );
}
