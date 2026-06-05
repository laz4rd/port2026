import Image from "next/image";
import GridBackgroundv2 from "@/components/GridBackgroundv2";

const HERO_IMG =
  "https://raw.githubusercontent.com/laz4rd/laz4rd/main/assets/hero.png";
const KAJU_IMG =
  "https://raw.githubusercontent.com/laz4rd/laz4rd/main/assets/kaju.png";

const projects = [
  {
    icon: "FANSI",
    name: "FANSI",
    href: "https://github.com/laz4rd/FANSI-Logger",
    category: "Library",
    desc: "Java ANSI color logger with icons and formatting",
    color: "#FA4101",
  },
  {
    icon: "X4MD",
    name: "X4MD",
    href: "https://github.com/laz4rd/X4MD",
    category: "AI / CLI",
    desc: "Pre-agentic LLM workflow with a Python TUI",
    color: "#B9E901",
  },
  {
    icon: "GPA",
    name: "GPA Calculator",
    href: "https://github.com/laz4rd/GPACalc",
    category: "Web App",
    desc: "GPA prediction and semester planning tool",
    color: "#FF479F",
  },
  {
    icon: "Tshll",
    name: "T::Shll",
    href: "https://github.com/laz4rd/tshll",
    category: "AI / Terminal",
    desc: "Conversational AI directly in your terminal",
    color: "#FA4101",
  },
  {
    icon: "sugarplum",
    name: "Sugarplum.nvim",
    href: "https://github.com/laz4rd/sugarplum.nvim",
    category: "Theme",
    desc: "Ghostty-inspired Neovim theme",
    color: "#B9E901",
  },
  {
    icon: "KyuNahiHoriPadhai",
    name: "Productivity Timer",
    href: "https://github.com/laz4rd/Study-Productivity-Timer-with-built-in-A.O.D.",
    category: "Utility",
    desc: "Minimalist productivity timer",
    color: "#FF479F",
  },
];

const skills = [
  "Next.js", "React Native", "Electron", "shadcn/ui", "Expo",
  "Java", "C", "C#", "CSS",
  "Blender", "After Effects", "Photoshop", "GIMP", "Figma", "Framer",
  "Raspberry Pi", "Espressif", "Adafruit",
  "Arch Linux", "MySQL", "Tinkercad",
];

const works = [
  {
    title: "Law of Machine Chapter 1",
    href: "https://youtu.be/wwp79p-7YXU",
    type: "Film",
  },
  {
    title: "Wonder Cinematic Trailer",
    href: "https://youtu.be/wXHJ0kUjw-A",
    type: "Cinematic",
  },
];

export default function Home() {
  return (
    <main className="bg-[#F6F4EF] text-[#1F1F1F]">

      {/* ── HERO ─────────────────────────────────────────── */}
      <GridBackgroundv2 minHeight="100vh">
        <section className="flex h-screen flex-col justify-center pl-6 pr-6">
          <h1 className="text-[clamp(3rem,12vw,14rem)] leading-none tracking-[-0.08em]">
            <span className="font-heading italic text-[#FA4101]">WH</span>
            <span className="font-body font-[800] text-[#1F1F1F]">
              ERE <span className="text-[#B9E901]">I</span>NNOVAT
            </span>
            <span className="font-heading italic text-[#1F1F1F]">ION</span>
            <br />
            <span className="font-body font-[800] text-[#1F1F1F]">
              MEETS ME <span className="text-[#FF479F]">.</span>
            </span>
          </h1>

          {/* scroll hint */}
          <div className="mt-12 flex items-center gap-3">
            <div className="h-px w-16 bg-[#1F1F1F]/30" />
            <span className="font-body text-sm uppercase tracking-[0.25em] text-[#1F1F1F]/50">
              Scroll to explore
            </span>
          </div>
        </section>
      </GridBackgroundv2>

      {/* ── WHO AM I ─────────────────────────────────────── */}
      <section className="px-6 py-32 md:px-16">
        <p className="font-body mb-12 text-sm uppercase tracking-[0.3em] text-[#FA4101]">
          01 — Who Am I
        </p>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1fr]">
          {/* Hero image */}
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={HERO_IMG}
              alt="Brijraj Singh Bhati"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Bio */}
          <div className="flex flex-col justify-center">
            <h2 className="font-body text-[clamp(2.5rem,5vw,4.5rem)] font-[800] leading-none tracking-[-0.04em] text-[#1F1F1F]">
              BRIJRAJ
              <br />
              <span className="font-heading italic text-[#FA4101]">Singh</span>
              <br />
              BHATI
            </h2>

            <p className="font-body mt-8 max-w-xl text-lg leading-relaxed text-[#1F1F1F]/70">
              Computer Engineering student at NMIMS, Mumbai. 3D Generalist,
              Filmmaker, Motion Graphics Animator, Programmer &amp; Designer.
              Building across software, hardware, and design — from mobile apps
              to cyberdecks, from open-source tools to technology-driven
              storytelling.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://lynxbrijraj.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body border border-[#1F1F1F] px-6 py-3 text-sm font-[700] uppercase tracking-[0.15em] transition-colors hover:bg-[#1F1F1F] hover:text-[#F6F4EF]"
              >
                Website ↗
              </a>
              <a
                href="mailto:brijrajbhati123@gmail.com"
                className="font-body bg-[#FA4101] px-6 py-3 text-sm font-[700] uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-80"
              >
                Email Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOTABLE WORKS ────────────────────────────────── */}
      <section className="border-t border-[#1F1F1F]/10 px-6 py-24 md:px-16">
        <p className="font-body mb-12 text-sm uppercase tracking-[0.3em] text-[#FA4101]">
          02 — Notable Works
        </p>
        <div className="flex flex-col divide-y divide-[#1F1F1F]/10">
          {works.map((w, i) => (
            <a
              key={i}
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-8 transition-colors hover:text-[#FA4101]"
            >
              <div className="flex items-baseline gap-6">
                <span className="font-body text-sm text-[#1F1F1F]/30">
                  0{i + 1}
                </span>
                <span className="font-body text-[clamp(1.5rem,4vw,3rem)] font-[800] uppercase leading-none tracking-tight">
                  {w.title}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-body hidden text-sm uppercase tracking-widest text-[#1F1F1F]/40 md:block">
                  {w.type}
                </span>
                <span className="text-2xl transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────── */}
      <section className="border-t border-[#1F1F1F]/10 bg-[#1F1F1F] px-6 py-24 md:px-16">
        <p className="font-body mb-12 text-sm uppercase tracking-[0.3em] text-[#FA4101]">
          03 — Projects
        </p>
        <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <a
              key={i}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-[#1F1F1F] p-8 transition-colors hover:bg-[#2a2a2a]"
            >
              <div>
                <div
                  className="mb-6 inline-block px-3 py-1 text-xs font-[700] uppercase tracking-widest"
                  style={{ backgroundColor: p.color, color: "#1F1F1F" }}
                >
                  {p.category}
                </div>
                <h3 className="font-body mb-3 text-2xl font-[800] uppercase tracking-tight text-white">
                  {p.name}
                </h3>
                <p className="font-body text-sm leading-relaxed text-white/50">
                  {p.desc}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-white/30 transition-colors group-hover:text-white">
                <span className="font-body text-xs uppercase tracking-widest">
                  View on GitHub
                </span>
                <span>↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────── */}
      <section className="border-t border-[#1F1F1F]/10 px-6 py-24 md:px-16">
        <p className="font-body mb-12 text-sm uppercase tracking-[0.3em] text-[#FA4101]">
          04 — Skills &amp; Tools
        </p>
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <span
              key={i}
              className="font-body border border-[#1F1F1F]/20 px-4 py-2 text-sm font-[700] uppercase tracking-wider text-[#1F1F1F]/60 transition-colors hover:border-[#FA4101] hover:text-[#FA4101]"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* ── CURRENTLY BUILDING ───────────────────────────── */}
      <section className="border-t border-[#1F1F1F]/10 bg-[#B9E901] px-6 py-24 md:px-16">
        <p className="font-body mb-12 text-sm uppercase tracking-[0.3em] text-[#1F1F1F]/50">
          05 — Currently Building
        </p>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1fr]">
          {/* Kaju image */}
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
            <Image
              src={KAJU_IMG}
              alt="Kaju Taklis"
              fill
              className="object-contain object-left"
              unoptimized
            />
          </div>

          {/* Text */}
          <div className="flex flex-col justify-center">
            <h2 className="font-body text-[clamp(3rem,7vw,6rem)] font-[800] leading-none tracking-[-0.04em] text-[#1F1F1F]">
              KAJU
              <br />
              <span className="font-heading italic">Taklis</span>
            </h2>
            <p className="font-body mt-6 max-w-sm text-lg leading-relaxed text-[#1F1F1F]/70">
              Leading and contributing to the Kaju Taklis open-source initiative
              — technology-driven projects at the intersection of code, design,
              and storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ─────────────────────────────────────── */}
      <section className="border-t border-[#1F1F1F]/10 px-6 py-24 md:px-16">
        <p className="font-body mb-12 text-sm uppercase tracking-[0.3em] text-[#FA4101]">
          06 — Packages &amp; Releases
        </p>
        <div className="max-w-2xl">
          <a
            href="https://github.com/laz4rd/FANSI-Logger/releases/tag/v1.0.0"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between border border-[#1F1F1F]/10 p-8 transition-colors hover:border-[#FA4101]"
          >
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="font-body text-xl font-[800] uppercase tracking-tight">
                  FANSI
                </span>
                <span className="font-body border border-[#FA4101] px-2 py-0.5 text-xs font-[700] uppercase tracking-widest text-[#FA4101]">
                  v1.0.0
                </span>
              </div>
              <p className="font-body text-sm leading-relaxed text-[#1F1F1F]/50">
                A fancy Java ANSI color logger for styled CLI output with
                colors, icons, and formatting. Ready for Maven integration.
              </p>
            </div>
            <span className="text-xl text-[#1F1F1F]/20 transition-colors group-hover:text-[#FA4101]">
              ↗
            </span>
          </a>
        </div>
      </section>

      {/* ── CONTACT / FOOTER ─────────────────────────────── */}
      <GridBackgroundv2 minHeight="60vh">
        <section className="flex min-h-[60vh] flex-col justify-center px-6 py-24 md:px-16">
          <p className="font-body mb-8 text-sm uppercase tracking-[0.3em] text-[#FA4101]">
            07 — Contact
          </p>
          <h2 className="font-body text-[clamp(3rem,10vw,9rem)] font-[800] leading-none tracking-[-0.06em] text-[#1F1F1F]">
            LET&apos;S
            <br />
            <span className="font-heading italic text-[#FA4101]">talk</span>
            <span className="font-body font-[800] text-[#FF479F]">.</span>
          </h2>

          <div className="mt-12 flex flex-wrap gap-6">
            <a
              href="mailto:brijrajbhati123@gmail.com"
              className="font-body text-lg font-[700] uppercase tracking-wider text-[#1F1F1F]/50 underline-offset-4 hover:text-[#FA4101] hover:underline"
            >
              brijrajbhati123@gmail.com
            </a>
            <a
              href="https://lynxbrijraj.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-lg font-[700] uppercase tracking-wider text-[#1F1F1F]/50 underline-offset-4 hover:text-[#FA4101] hover:underline"
            >
              lynxbrijraj.vercel.app ↗
            </a>
          </div>

          <p className="font-body mt-24 text-xs uppercase tracking-widest text-[#1F1F1F]/20">
            © {new Date().getFullYear()} Brijraj Singh Bhati
          </p>
        </section>
      </GridBackgroundv2>
    </main>
  );
}