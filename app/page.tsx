"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Music2,
  Pause,
  Play,
  Sparkles,
  X
} from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import { CharacterSelector } from "@/components/character/CharacterSelector";
import { CharacterStage } from "@/components/character/CharacterStage";
import { TypewriterText, WordPopText } from "@/components/TypewriterText";
import { characters, journey, projects, skills, type Character } from "@/data/portfolio";

const aboutMe =
  "Saya adalah Web Developer yang fokus membangun interface modern dengan React, Next.js, Tailwind CSS, animasi, dan pengalaman pengguna yang rapi. Saya suka membuat tampilan yang punya karakter, tetapi tetap jelas, responsif, dan mudah dipakai.";

const storySections = [
  { id: "intro", number: "00", label: "Intro" },
  { id: "profile", number: "01", label: "Profile" },
  { id: "philosophy", number: "02", label: "Philosophy" },
  { id: "skills", number: "03", label: "Skills" },
  { id: "projects", number: "04", label: "Projects" },
  { id: "experience", number: "05", label: "Experience" },
  { id: "certificates", number: "06", label: "Certificates" },
  { id: "contact", number: "07", label: "Contact" }
];

const storyMetrics = [
  {
    title: "6 Portfolio Projects",
    description: "Project yang ditampilkan mencakup e-commerce, travel, platform konten, katalog undangan, toko gadget, dan company profile teknologi."
  },
  {
    title: "React + Next.js Focus",
    description: "Stack utama yang ditonjolkan adalah React, Next.js, TypeScript, Tailwind CSS, dan motion untuk membangun UI modern."
  },
  {
    title: "Interactive UI",
    description: "Kekuatan utama web ini ada pada visual identity, animasi, hover state, transisi, dan pengalaman portfolio yang mudah diingat."
  },
  {
    title: "Client Ready Direction",
    description: "Struktur portfolio dibuat untuk memperlihatkan kemampuan desain UI, frontend implementation, dan komunikasi project secara jelas."
  }
];

const heroProofItems = [
  {
    label: "Primary Stack",
    value: "Next.js / React / Tailwind"
  },
  {
    label: "Best Fit",
    value: "Portfolio, landing page, e-commerce UI"
  },
  {
    label: "Strength",
    value: "Visual identity + interaction detail"
  }
];

const certificates = [
  {
    title: "Training Public Speaking",
    description:
      "Sertifikat ini diberikan atas partisipasi dalam kegiatan Training Public Speaking yang diselenggarakan oleh FESt Regional Malang bersama BEM Fakultas Ekonomi dan Bisnis Universitas Muhammadiyah Malang. Kegiatan ini berfokus pada pengembangan kemampuan berbicara di depan umum, membangun kepercayaan diri, serta meningkatkan keterampilan komunikasi yang efektif dalam lingkungan akademik maupun profesional.",
    page: 1,
    theme: { primary: "#1f5f9f", secondary: "#d5a63a", dark: "#071426" }
  },
  {
    title: "Webinar Self-Development",
    description:
      "Sertifikat ini diperoleh dari kegiatan Webinar Self-Development dengan tema \"Milenial Mastery: Navigasi Diri Menuju Puncak Potensi\". Program ini memberikan wawasan mengenai pengembangan potensi diri, penguatan mindset, serta strategi membangun kualitas pribadi agar mampu berkembang secara lebih terarah dan produktif.",
    page: 2,
    theme: { primary: "#f2d27a", secondary: "#fff1bf", dark: "#2a2110" }
  },
  {
    title: "FESt Go World Asia Futurepreneur Selection Program",
    description:
      "Sertifikat ini diberikan atas partisipasi dalam FESt Go World Asia Futurepreneur Selection Program 2024. Kegiatan ini berkaitan dengan pengembangan jiwa kewirausahaan, wawasan internasional, serta pemahaman mengenai peluang dan tantangan dalam dunia entrepreneurship modern. Sertifikat ini menunjukkan keterlibatan aktif dalam program pengembangan futurepreneur tingkat internasional.",
    page: 3,
    theme: { primary: "#22a86b", secondary: "#d4aa3a", dark: "#061b14" }
  },
  {
    title: "Future Entrepreneur Summit Malang 2024",
    description:
      "Sertifikat ini diperoleh sebagai peserta dalam kegiatan Future Entrepreneur Summit Malang 2024 yang diselenggarakan oleh FESt Regional Malang bersama BEM Fakultas Ekonomi dan Bisnis Universitas Muhammadiyah Malang. Kegiatan ini berfokus pada peningkatan wawasan kewirausahaan, inovasi bisnis, serta pengembangan pola pikir kreatif untuk menghadapi dunia usaha dan industri.",
    page: 4,
    theme: { primary: "#8b5cff", secondary: "#d7a84b", dark: "#120920" }
  },
  {
    title: "Pelatihan Entrepreneurship",
    description:
      "Sertifikat ini diberikan atas partisipasi dalam kegiatan Pelatihan Entrepreneurship yang diselenggarakan oleh FESt Regional Malang bersama BEM Fakultas Ekonomi dan Bisnis Universitas Muhammadiyah Malang. Pelatihan ini bertujuan untuk memperkuat pemahaman dasar mengenai kewirausahaan, membangun mental bisnis, serta mengembangkan kemampuan dalam melihat peluang usaha secara kreatif dan inovatif.",
    page: 5,
    theme: { primary: "#d34b35", secondary: "#d8aa3d", dark: "#220b08" }
  }
].map((certificate) => ({
  ...certificate,
  issuer: "Bagas Satria Fernanda",
  note: "Verified PDF Document",
  file: "/certificates/bagas-satria-fernanda-certificate.pdf",
  preview: `/certificates/previews/certificate-page-${certificate.page}-upright.png`
}));

function MouseGlow() {
  useEffect(() => {
    const glow = document.querySelector<HTMLElement>("[data-mouse-glow]");
    if (!glow) return;

    const move = (event: PointerEvent) => {
      glow.style.setProperty("--x", `${event.clientX}px`);
      glow.style.setProperty("--y", `${event.clientY}px`);
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div data-mouse-glow className="pointer-events-none fixed inset-0 z-30 mouse-glow" />;
}

function SpaceCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setMounted(true);
    document.documentElement.classList.add("custom-cursor-active");

    const move = (event: PointerEvent) => {
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      }
      const target = event.target as HTMLElement | null;
      cursor.current?.classList.toggle(
        "space-cursor-hover",
        Boolean(target?.closest("button,a,[role='button'],.character-card,.detail-modal-close,.project-bubble,.story-timeline-item,.story-panel,.skill-meter,.metric-card"))
      );
    };

    window.addEventListener("pointermove", move);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", move);
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div ref={cursor} className="space-cursor" aria-hidden="true">
      <svg viewBox="0 0 32 32" className="space-cursor-ship">
        <path className="ship-body" d="M16 2 22 19 16 16 10 19 16 2Z" />
        <path className="ship-wing" d="M10 18 3 27l11-5 2-6-6 2Z" />
        <path className="ship-wing" d="M22 18 29 27l-11-5-2-6 6 2Z" />
        <path className="ship-core" d="M16 8 18.2 15.2 16 14.2 13.8 15.2 16 8Z" />
        <path className="ship-trail" d="M13 23 16 30l3-7-3 1.6L13 23Z" />
      </svg>
      <span />
    </div>,
    document.body
  );
}

function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.28;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      setLoading(true);
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="music-player" aria-label="Background music player">
      <audio
        ref={audioRef}
        src="/audio/ariana-bye-altare-remix.mp3"
        preload="none"
        loop
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      <button
        type="button"
        className={playing ? "music-button music-button-playing" : "music-button"}
        onClick={toggleMusic}
        aria-label={playing ? "Pause background music" : "Play background music"}
      >
        <span className="music-button-icon">
          {loading ? <Music2 className="h-4 w-4" /> : playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </span>
        <span className="music-button-text">
          <span>{playing ? "Music On" : "Music"}</span>
          <small>{loading ? "Loading" : "Altare Remix"}</small>
        </span>
      </button>
    </div>
  );
}

function EnergyCore({ color }: { color: string }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.25;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.42;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.8}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.85}
          metalness={0.55}
          roughness={0.25}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function SceneBackground({ color }: { color: string }) {
  return (
    <div className="scene-background fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 4, 5]} intensity={1.2} color={color} />
        <Stars radius={70} depth={40} count={1800} factor={4} fade speed={0.7} />
        <EnergyCore color={color} />
      </Canvas>
    </div>
  );
}

function IntroScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.section
      exit={{ opacity: 0, scale: 1.04, filter: "blur(14px)" }}
      transition={{ duration: 0.85, ease: "easeInOut" }}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden"
    >
      <div className="absolute inset-0 scanlines opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,246,255,0.14),transparent_34%),linear-gradient(180deg,rgba(3,6,17,0.08),rgba(3,6,17,0.28))]" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <div className="intro-logo-shell mx-auto mb-8">
          <span className="intro-logo-ring intro-logo-ring-primary" aria-hidden="true" />
          <span className="intro-logo-ring intro-logo-ring-secondary" aria-hidden="true" />
          <Image
            src="/images/bsf-logo-raw-clean.png"
            alt="BSF logo"
            width={1254}
            height={1254}
            priority
            className="intro-logo-image"
          />
        </div>
        <p className="intro-name-label name-cyberpunk mb-3 font-semibold uppercase text-cyanCore/80">
          BAGAS SATRIA FERNANDA
        </p>
        <h1 className="sr-only">Choose Your Character</h1>
        <div className="choose-title-art choose-title-art-intro mx-auto" aria-hidden="true">
          <Image
            src="/images/choose-your-character-title-clean.png"
            alt=""
            width={2094}
            height={473}
            priority
            className="choose-title-art-image"
          />
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
          <TypewriterText text="Open the interactive portfolio and explore frontend projects, skills, and contact links." />
        </p>
        <button onClick={onEnter} className="neon-button mx-auto mt-10">
          <Sparkles className="h-5 w-5" />
          Enter Portfolio
        </button>
      </motion.div>
    </motion.section>
  );
}

function AnimatedSpaceBackdrop() {
  return (
    <div className="space-backdrop fixed inset-0 -z-10" aria-hidden="true">
      <div className="space-backdrop-image" />
      <div className="space-backdrop-vignette" />
      <span className="shooting-star shooting-star-1" />
      <span className="shooting-star shooting-star-2" />
      <span className="shooting-star shooting-star-3" />
      <span className="shooting-star shooting-star-4" />
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  tone
}: {
  eyebrow: string;
  title: string;
  tone: "profile" | "philosophy" | "skills" | "projects" | "experience" | "certificates" | "contact";
}) {
  return (
    <div className={`section-title reveal mb-8 section-title-${tone}`}>
      <p className="section-title-eyebrow text-xs font-bold uppercase tracking-[0.38em]">{eyebrow}</p>
      <h2 className="section-title-text mt-3 font-display text-4xl font-bold uppercase sm:text-5xl">{title}</h2>
    </div>
  );
}

function StoryPortfolio({
  character,
  activeIndex,
  onChangeCharacter,
  onReturnStart,
  onSectionChange
}: {
  character: Character;
  activeIndex: number;
  onChangeCharacter: () => void;
  onReturnStart: () => void;
  onSectionChange?: (sectionId: string) => void;
}) {
  const [activeSection, setActiveSection] = useState("intro");
  const [progress, setProgress] = useState(0);
  const [storyDockOpen, setStoryDockOpen] = useState(true);
  const [activeMetric, setActiveMetric] = useState<(typeof storyMetrics)[number] | null>(null);
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const activeStorySection = storySections.find((section) => section.id === activeSection) ?? storySections[0];

  useEffect(() => {
    const nodes = storySections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      const activationLine = window.innerHeight * 0.34;
      let closestSection = nodes[0]?.id ?? activeSection;

      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        if (rect.top <= activationLine && rect.bottom > 90) {
          closestSection = node.id;
        }
      }

      if (closestSection && closestSection !== activeSection) {
        setActiveSection(closestSection);
        onSectionChange?.(closestSection);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [activeSection, onSectionChange]);

  useEffect(() => {
    setStoryDockOpen(activeSection === "intro");
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="relative px-5 pb-20 pt-8 sm:px-8 lg:px-10">
      <div className="story-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <aside
        className={storyDockOpen ? "story-dock story-dock-open hidden xl:block" : "story-dock story-dock-closed hidden xl:block"}
        style={{ "--panel-color": character.accentColor } as React.CSSProperties}
      >
        <button
          type="button"
          className={activeSection === "intro" && storyDockOpen ? "story-dock-toggle story-dock-toggle-hidden" : "story-dock-toggle"}
          onClick={() => setStoryDockOpen((open) => !open)}
          aria-label={storyDockOpen ? "Hide story index" : "Show story index"}
          aria-hidden={activeSection === "intro" && storyDockOpen}
          tabIndex={activeSection === "intro" && storyDockOpen ? -1 : 0}
        >
          {storyDockOpen ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>

        <div className="story-active-hud holo-panel">
          <span className="story-active-hud-label">Active Section</span>
          <span className="story-active-hud-value">
            {activeStorySection.number} {activeStorySection.label}
          </span>
        </div>

        <div className="story-rail">
          <div className="story-rail-card holo-panel">
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-cyanCore/70">Story Index</p>
            <div className="mt-6 space-y-3">
              {storySections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={section.id === activeSection ? "story-rail-item story-rail-item-active" : "story-rail-item"}
                >
                  <span>{section.number}</span>
                  <span>{section.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <button type="button" className="return-start-button" onClick={onReturnStart}>
        <Sparkles className="h-4 w-4" />
        Start
      </button>

      <section className="story-section hero-story mx-auto max-w-7xl" id="intro">
        <div className="story-hero-shell">
          <div className="story-hero-grid">
            <motion.div
              className="story-hero-visual"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <CharacterStage character={character} index={activeIndex} active framed className="story-hero-image" />
              <div className="story-hero-label">
                <p>{character.name}</p>
                <span>{character.role}</span>
              </div>
            </motion.div>

            <div className="story-hero-copy">
              <p className="story-kicker">Selected Character</p>
              <div className="name-art name-art-profile" aria-label="BAGAS SATRIA FERNANDA">
                <Image
                  src="/images/bagas-name-art.png"
                  alt=""
                  width={1040}
                  height={480}
                  className="name-art-image"
                  priority
                />
              </div>
              <p className="story-subtitle">Web Developer</p>
              <p className="story-number-motto">Fortis Fortuna Adiuvat</p>
              <p className="story-tagline">
                <TypewriterText text="Building modern, interactive, and immersive web experiences." />
              </p>
              <div className="hero-proof-strip">
                {heroProofItems.map((item) => (
                  <div key={item.label} className="hero-proof-item">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#profile" className="small-action">Explore Story</a>
                <a href="#projects" className="small-action">View Projects</a>
                <a href="#contact" className="small-action">Contact</a>
                <button onClick={onChangeCharacter} className="small-action subtle">Change Character</button>
              </div>
            </div>
          </div>

          <div className="story-metrics">
            {storyMetrics.map((metric) => (
              <motion.div
                key={metric.title}
                className="metric-card cursor-none"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                whileHover={{
                  y: -8,
                  scale: 1.045,
                  rotateX: 4,
                  rotateY: -3,
                  filter: "brightness(1.16) saturate(1.18)"
                }}
                whileTap={{
                  scale: 0.96,
                  y: -2,
                  rotateX: 0,
                  rotateY: 0
                }}
                transition={{ type: "spring", stiffness: 360, damping: 18, mass: 0.75 }}
                onClick={() => setActiveMetric(activeMetric?.title === metric.title ? null : metric)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveMetric(activeMetric?.title === metric.title ? null : metric);
                  }
                }}
              >
                {metric.title}
              </motion.div>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {activeMetric && (
              <motion.div
                key={activeMetric.title}
                className="metric-detail-panel"
                initial={{ opacity: 0, y: -12, scale: 0.98, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, scale: 0.98, filter: "blur(8px)" }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="story-small">{activeMetric.title}</p>
                <p className="story-paragraph mt-3">{activeMetric.description}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="story-section story-band mx-auto max-w-7xl" id="profile">
        <SectionTitle eyebrow="01" title="Profile" tone="profile" />
        <div className="story-two-col">
          <motion.div className="story-panel reveal">
            <p className="story-paragraph">{aboutMe}</p>
          </motion.div>
          <motion.div className="story-panel reveal">
            <p className="story-small">Selected character</p>
            <h3 className="story-panel-title">{character.name}</h3>
            <p className="story-panel-copy">{character.role}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {character.skills.map((skill) => (
                <span key={skill} className="rounded border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300">{skill}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="story-section story-band mx-auto max-w-7xl" id="philosophy">
        <SectionTitle eyebrow="02" title="Philosophy" tone="philosophy" />
        <div className="story-panel story-philosophy reveal">
          <h3 className="story-philosophy-title story-philosophy-title-highlight">
            <WordPopText text="I build interfaces that feel alive." />
          </h3>
          <p className="story-paragraph">
            Saya percaya website bukan hanya soal tampilan, tetapi juga alur, interaksi, performa, dan pengalaman pengguna.
          </p>
        </div>
      </section>

      <section className="story-section story-band mx-auto max-w-7xl" id="skills">
        <SectionTitle eyebrow="03" title="Skills" tone="skills" />
        <div className="story-marquee">
          <div className="story-marquee-track">
            {skills.map((skill) => (
              <span key={skill.name}>{skill.name}</span>
            ))}
            {skills.map((skill) => (
              <span key={`${skill.name}-dup`}>{skill.name}</span>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-8">
          {skills.map((skill) => (
            <motion.div key={skill.name} className="skill-meter reveal">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-semibold text-white">{skill.name}</span>
                <span className="text-sm text-slate-500">{skill.level}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  style={{ background: `linear-gradient(90deg, ${character.accentColor}, #ffffff)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="story-section story-band mx-auto max-w-7xl" id="projects">
        <SectionTitle eyebrow="04" title="Projects" tone="projects" />
        <p className="section-support reveal">
          Project utama dibuat sebagai bukti kemampuan membangun UI modern, struktur frontend, dan pengalaman digital untuk beberapa jenis kebutuhan bisnis.
        </p>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="project-card reveal"
              style={
                {
                  "--project-primary": project.theme.primary,
                  "--project-secondary": project.theme.secondary,
                  "--project-dark": project.theme.dark
                } as React.CSSProperties
              }
              whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
            >
              <div className="project-thumb">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 90vw"
                  className="project-thumb-image"
                />
                <span className="project-status project-bubble">{project.status}</span>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.28em] text-slate-500">Portfolio Mission</p>
              <h3 className="project-card-title mt-4 font-display text-2xl font-bold uppercase">{project.title}</h3>
              <p className="project-card-description">{project.shortDescription}</p>
              <div className="project-proof-grid">
                <div>
                  <span>Role</span>
                  <strong>{project.role}</strong>
                </div>
                <div>
                  <span>Focus</span>
                  <strong>{project.focus}</strong>
                </div>
                <div>
                  <span>Proof</span>
                  <strong>{project.proof}</strong>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="project-tech-chip project-bubble">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-actions mt-6">
                <span className="project-action-index">0{index + 1}</span>
                <a href={project.image} target="_blank" rel="noreferrer" className="small-action" aria-label={`${project.title} project preview`}>
                  <FileText className="h-4 w-4" />
                  Preview
                </a>
                <button type="button" onClick={() => setActiveProject(project)} className="small-action subtle">View Detail</button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="story-section story-band mx-auto max-w-7xl" id="experience">
        <SectionTitle eyebrow="05" title="Experience" tone="experience" />
        <div className="story-timeline">
          {journey.map((item, index) => (
            <div key={item} className="story-timeline-item reveal">
              <span className="story-timeline-dot" />
              <div>
                <p className="story-timeline-phase">Phase 0{index + 1}</p>
                <h3 className="story-timeline-title">{item}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="story-section story-band mx-auto max-w-7xl" id="certificates">
        <SectionTitle eyebrow="06" title="Certificates" tone="certificates" />
        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              key={`${certificate.file}-${certificate.page}`}
              className={`certificate-card certificate-card-${index % 2 === 0 ? "left" : "right"} holo-panel`}
              style={
                {
                  "--panel-color": certificate.theme.primary,
                  "--cert-secondary": certificate.theme.secondary,
                  "--cert-dark": certificate.theme.dark,
                  "--cert-index": index
                } as React.CSSProperties
              }
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -120 : 120,
                y: 70,
                scale: 0.92,
                rotateX: 9,
                rotateZ: index % 2 === 0 ? -2.4 : 2.4,
                filter: "blur(14px)"
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                rotateX: 0,
                rotateZ: 0,
                filter: "blur(0px)"
              }}
              viewport={{ once: false, amount: 0.46 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, rotateX: 3, rotateY: -3 }}
            >
              <div className="certificate-thumb">
                <span className="certificate-badge">0{index + 1}</span>
                <Image
                  src={certificate.preview}
                  alt={`${certificate.title} preview`}
                  width={1799}
                  height={1272}
                  className="certificate-image"
                />
              </div>
              <div className="certificate-content">
                <div className="certificate-meta">
                  <span className="certificate-icon">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="certificate-note">{certificate.note}</p>
                    <h3 className="certificate-title">Certificate {certificate.page}</h3>
                    <p className="certificate-issuer">
                      {certificate.title}
                    </p>
                  </div>
                </div>
                <p className="certificate-description">
                  {certificate.description}
                </p>
                <p className="certificate-scroll-copy">
                  {certificate.issuer} - Page {certificate.page} of 5
                </p>
                <div className="certificate-actions">
                  <a href={`${certificate.file}#page=${certificate.page}`} target="_blank" rel="noreferrer" className="small-action">
                    <FileText className="h-4 w-4" />
                    View PDF
                  </a>
                  <a href={certificate.file} download className="small-action subtle">
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="story-section mx-auto max-w-7xl pb-6 pt-12" id="contact">
        <SectionTitle eyebrow="07" title="Contact" tone="contact" />
        <motion.div className="reveal holo-panel p-8 text-center sm:p-12" style={{ "--panel-color": character.accentColor } as React.CSSProperties}>
          <p className="text-xs font-bold uppercase tracking-[0.38em]" style={{ color: character.accentColor }}>
            Contact Command
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-tight text-white sm:text-6xl">
            <WordPopText text="Let's Build Something Great Together" />
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a className="contact-button" href="mailto:bagassf09@gmail.com"><Mail className="h-5 w-5" />Email</a>
            <a className="contact-button" href="https://wa.me/6282228931153" target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" />WhatsApp</a>
            <a className="contact-button" href="https://www.instagram.com/bgs.frnnda_?igsh=MTJ0aHUyeGd6YjlzbQ%3D%3D&utm_source=qr" target="_blank" rel="noreferrer"><Instagram className="h-5 w-5" />Instagram</a>
            <a className="contact-button" href="https://www.tiktok.com/@hibbyboyy?_r=1&_t=ZS-97Vqk8nbuaL" target="_blank" rel="noreferrer"><Music2 className="h-5 w-5" />TikTok</a>
            <a className="contact-button" href="https://github.com/bagassfernanda" target="_blank" rel="noreferrer"><Github className="h-5 w-5" />GitHub</a>
            <a className="contact-button" href="https://www.linkedin.com/in/bagas-satria-fernanda-3a1a32419?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer"><Linkedin className="h-5 w-5" />LinkedIn</a>
          </div>
        </motion.div>
      </section>
      <AnimatePresence>
        {activeProject && (
          <ProjectDetailModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}

function ProjectDetailModal({
  project,
  onClose
}: {
  project: (typeof projects)[number];
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    setMounted(true);
    document.documentElement.classList.add("detail-modal-open");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.documentElement.classList.remove("detail-modal-open");
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  const detailSections = [
    { title: "Deskripsi Singkat", body: project.description },
    { title: "Latar Belakang", body: project.background },
    { title: "Filosofi Project", body: project.philosophy },
    { title: "Manfaat dan Tujuan", body: project.benefits },
    { title: "Visi", body: project.vision },
    { title: "Misi", body: project.mission }
  ];

  if (!mounted) return null;

  const projectThemeStyle = {
    "--project-primary": project.theme.primary,
    "--project-secondary": project.theme.secondary,
    "--project-dark": project.theme.dark
  } as React.CSSProperties;

  return createPortal(
    <>
      <motion.div
        className="detail-modal-backdrop"
        style={projectThemeStyle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.18, ease: "easeOut" } }}
        onClick={onClose}
      />
      <div className="detail-modal-layer" style={projectThemeStyle}>
        <motion.button
          type="button"
          className="detail-modal-close"
          onClick={onClose}
          aria-label="Close project detail"
          initial={{ opacity: 0, scale: 0.72, y: 14, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          exit={{
            opacity: 0,
            scale: 0.72,
            y: 10,
            filter: "blur(8px)",
            transition: { duration: 0.22, ease: [0.55, 0, 1, 0.45] }
          }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.08, rotate: 90 }}
          whileTap={{ scale: 0.9, rotate: 135 }}
        >
          <X className="h-5 w-5" />
        </motion.button>
        <motion.div
          className="detail-modal project-detail-modal"
          onWheel={(event) => event.stopPropagation()}
          onTouchMove={(event) => event.stopPropagation()}
          initial={{ opacity: 0, scale: 0.72, y: 42, rotateX: 8, filter: "blur(20px) brightness(1.4)" }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0, filter: "blur(0px) brightness(1)" }}
          exit={{
            opacity: 0,
            scale: 0.72,
            y: 24,
            rotateX: 8,
            filter: "blur(16px) brightness(0.85)",
            transition: { duration: 0.22, ease: [0.55, 0, 1, 0.45] }
          }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="project-detail-content">
            <div className="project-detail-side">
              <div className="project-detail-image-wrap project-bubble">
                <Image
                  src={project.imageFull || project.image}
                  alt={`${project.title} full preview`}
                  width={2048}
                  height={1536}
                  className="project-detail-image"
                  priority
                />
              </div>
              <div className="project-detail-summary project-bubble">
                <p className="story-small">Project Detail</p>
                <h3 className="detail-modal-title">{project.title}</h3>
                <span className="project-detail-status project-bubble">{project.status}</span>
                <div className="project-detail-proof">
                  <span>{project.role}</span>
                  <span>{project.focus}</span>
                  <span>{project.proof}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="project-tech-chip project-bubble">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="project-detail-sections">
              {detailSections.map((section) => (
                <section key={section.title} className="project-detail-section project-bubble">
                  <h4>{section.title}</h4>
                  <p>{section.body}</p>
                </section>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </>,
    document.body
  );
}

function TopNav({
  selected,
  activeSection,
  onShowProfile,
  onChoose
}: {
  selected: boolean;
  activeSection: string;
  onShowProfile: () => void;
  onChoose: () => void;
}) {
  const goTo = (id: string) => {
    if (!selected) onShowProfile();
    window.setTimeout(() => {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, selected ? 0 : 500);
  };

  const characterActive = ["characters", "intro", "profile", "philosophy"].includes(activeSection);

  return (
    <nav className="fixed left-1/2 top-4 z-40 hidden -translate-x-1/2 items-center gap-2 rounded border border-white/10 bg-black/30 px-3 py-2 backdrop-blur-xl md:flex">
      <button className={characterActive ? "nav-chip nav-chip-characters nav-chip-active" : "nav-chip nav-chip-characters"} onClick={onChoose}>
        Characters
      </button>
      <button className={activeSection === "skills" ? "nav-chip nav-chip-skills nav-chip-active" : "nav-chip nav-chip-skills"} onClick={() => goTo("#skills")}>
        Skills
      </button>
      <button className={activeSection === "projects" ? "nav-chip nav-chip-projects nav-chip-active" : "nav-chip nav-chip-projects"} onClick={() => goTo("#projects")}>
        Projects
      </button>
      <button className={activeSection === "experience" ? "nav-chip nav-chip-experience nav-chip-active" : "nav-chip nav-chip-experience"} onClick={() => goTo("#experience")}>
        Experience
      </button>
      <button className={activeSection === "certificates" ? "nav-chip nav-chip-certificates nav-chip-active" : "nav-chip nav-chip-certificates"} onClick={() => goTo("#certificates")}>
        Certificates
      </button>
      <button className={activeSection === "contact" ? "nav-chip nav-chip-contact nav-chip-active" : "nav-chip nav-chip-contact"} onClick={() => goTo("#contact")}>
        Contact
      </button>
    </nav>
  );
}

function CosmicBigBangTransition({ color }: { color: string }) {
  const particles = Array.from({ length: 36 });

  return (
    <motion.div
      className="cosmic-transition"
      style={{ "--burst-color": color } as React.CSSProperties}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      aria-hidden="true"
    >
      <div className="cosmic-transition-vortex" />
      <div className="cosmic-transition-core" />
      <div className="cosmic-transition-ring cosmic-transition-ring-1" />
      <div className="cosmic-transition-ring cosmic-transition-ring-2" />
      <div className="cosmic-transition-ring cosmic-transition-ring-3" />
      <div className="cosmic-transition-ring cosmic-transition-ring-4" />
      <div className="cosmic-transition-particles">
        {particles.map((_, index) => (
          <span key={index} style={{ "--particle-index": index } as React.CSSProperties} />
        ))}
      </div>
      <div className="cosmic-transition-stardust" />
      <div className="cosmic-transition-flash" />
    </motion.div>
  );
}

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [selected, setSelected] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("characters");
  const activeCharacter = characters[activeIndex];
  const themeColor = activeCharacter.accentColor;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let rafId = 0;

    const syncModalScrollLock = () => {
      if (document.documentElement.classList.contains("detail-modal-open")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const observer = new MutationObserver(syncModalScrollLock);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateGalaxy = () => {
      const scrollY = window.scrollY;
      const rotation = (scrollY * 0.022) % 360;
      const tiltX = Math.max(-8, Math.min(8, scrollY / 180));
      const tiltY = Math.max(-10, Math.min(10, Math.sin(scrollY / 420) * 8));

      document.documentElement.style.setProperty("--galaxy-rotation", `${rotation}deg`);
      document.documentElement.style.setProperty("--galaxy-tilt-x", `${tiltX}deg`);
      document.documentElement.style.setProperty("--galaxy-tilt-y", `${tiltY}deg`);
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateGalaxy);
    };

    const onPointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--galaxy-pointer-x", `${(event.clientX / window.innerWidth - 0.5) * 18}deg`);
      document.documentElement.style.setProperty("--galaxy-pointer-y", `${(event.clientY / window.innerHeight - 0.5) * 18}deg`);
    };

    updateGalaxy();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  useEffect(() => {
    if (!selected) {
      setActiveSection("characters");
    }
  }, [selected]);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        if (element.classList.contains("project-card")) return;

        gsap.fromTo(
          element,
          { opacity: 0, y: 34, rotate: -4, scale: 0.98, filter: "blur(10px)" },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 82%", toggleActions: "play reverse play reverse" }
          }
        );
      });

      const projectsSection = document.getElementById("projects");
      const projectCards = gsap.utils.toArray<HTMLElement>("#projects .project-card");
      const projectImages = gsap.utils.toArray<HTMLElement>("#projects .project-thumb-image");

      if (projectsSection && projectCards.length) {
        const projectTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: projectsSection,
            start: "top 76%",
            toggleActions: "restart none none reverse",
            onEnter: () => projectsSection.classList.add("projects-in-view"),
            onEnterBack: () => projectsSection.classList.add("projects-in-view"),
            onLeaveBack: () => projectsSection.classList.remove("projects-in-view")
          }
        });

        projectTimeline
          .fromTo(
            "#projects .section-title",
            { opacity: 0, y: 24, scale: 0.96, filter: "blur(14px) brightness(1.3)" },
            { opacity: 1, y: 0, scale: 1, filter: "blur(0px) brightness(1)", duration: 0.75, ease: "power3.out" },
            0
          )
          .fromTo(
            projectCards,
            {
              autoAlpha: 0,
              y: 46,
              scale: 0.94,
              rotateX: 11,
              transformPerspective: 900,
              transformOrigin: "center bottom",
              filter: "blur(14px) brightness(1.22)"
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
              filter: "blur(0px) brightness(1)",
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.11
            },
            0.12
          )
          .fromTo(
            projectImages,
            { scale: 1.08, filter: "saturate(0.82) brightness(0.82)" },
            { scale: 1.01, filter: "saturate(1) brightness(1)", duration: 1, ease: "power2.out", stagger: 0.11 },
            0.22
          );
      }
    });

    return () => context.revert();
  }, [selected]);

  const runCosmicTransition = (onPeak: () => void) => {
    if (isTransitioning) return;

    setIsTransitioning(true);
    window.setTimeout(onPeak, 860);
    window.setTimeout(() => setIsTransitioning(false), 1850);
  };

  const startCharacterTransition = () => {
    runCosmicTransition(() => {
      setSelected(true);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      window.requestAnimationFrame(() => {
        document.getElementById("intro")?.scrollIntoView({ behavior: "instant", block: "start" });
      });
    });
  };

  const startInterfaceTransition = () => {
    runCosmicTransition(() => {
      setIntro(false);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
  };

  const returnStartInterface = () => {
    runCosmicTransition(() => {
      setSelected(false);
      setActiveSection("characters");
      setIntro(true);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
  };

  return (
    <div className="portfolio-root min-h-screen overflow-x-hidden text-white" style={{ "--theme-color": themeColor } as React.CSSProperties}>
      <AnimatedSpaceBackdrop />
      {!intro && <SceneBackground color={themeColor} />}
      {!intro && <MouseGlow />}
      <SpaceCursor />
      <MusicPlayer />
      <AnimatePresence>{isTransitioning && <CosmicBigBangTransition color={themeColor} />}</AnimatePresence>
      {!intro && !selected && (
        <button type="button" className="return-start-button" onClick={returnStartInterface}>
          <Sparkles className="h-4 w-4" />
          Start
        </button>
      )}
      {!intro && selected && (
        <TopNav
          selected={selected}
          activeSection={activeSection}
          onShowProfile={() => setSelected(true)}
          onChoose={() => {
            setSelected(false);
            setActiveSection("characters");
          }}
        />
      )}
      <AnimatePresence>{intro && <IntroScreen onEnter={startInterfaceTransition} />}</AnimatePresence>

      {!intro && (
        !selected ? (
          <CharacterSelector
            characters={characters}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            onSelect={startCharacterTransition}
          />
        ) : (
          <StoryPortfolio
            character={activeCharacter}
            activeIndex={activeIndex}
            onChangeCharacter={() => {
              setIsTransitioning(false);
              setSelected(false);
            }}
            onReturnStart={returnStartInterface}
            onSectionChange={setActiveSection}
          />
        )
      )}
    </div>
  );
}
