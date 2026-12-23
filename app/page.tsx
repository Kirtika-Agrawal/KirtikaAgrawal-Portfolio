import Typing from "@/components/Typing";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import {
  profile, experience, hackathons, certifications, education, skills, interests,
} from "@/lib/data";

const nav = ["about", "skills", "projects", "experience", "education"];

export default function Home() {
  return (
    <main>
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <a href="#hero" className="font-mono font-semibold">
            <span className="gradient-text">kirtika</span>.dev
          </a>
          <div className="flex items-center gap-5 text-sm">
            <div className="hidden gap-5 sm:flex">
              {nav.map((n) => (
                <a key={n} href={`#${n}`} className="capitalize text-muted transition hover:text-accent">
                  {n}
                </a>
              ))}
            </div>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="hero" className="mx-auto flex min-h-[85vh] max-w-5xl flex-col justify-center px-6">
        <p className="mb-3 font-mono text-sm text-accent">Hi, I&apos;m</p>
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
          <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="mt-5 h-8 text-xl text-muted sm:text-2xl">
          <Typing words={profile.roles} />
        </p>
        <p className="mt-6 max-w-xl text-lg">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-full bg-accent px-5 py-2.5 font-medium text-white transition hover:scale-105">
            See my work
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-border bg-card px-5 py-2.5 font-medium transition hover:border-accent">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-border bg-card px-5 py-2.5 font-medium transition hover:border-accent">
            LinkedIn
          </a>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="rounded-full border border-border bg-card px-5 py-2.5 font-medium transition hover:border-accent">
              Get in touch
            </a>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <h2 className="mb-6 text-3xl font-bold"><span className="gradient-text">About me</span></h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Off the keyboard, I read a lot: {interests.reads}. On repeat right now: <em>{interests.song}</em>.
          </p>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
        <Reveal><h2 className="mb-10 text-3xl font-bold"><span className="gradient-text">Skills</span></h2></Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {Object.entries(skills).map(([group, items]) => (
            <Reveal key={group}>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="mb-3 font-semibold">{group}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full border border-border px-3 py-1 text-sm transition hover:border-accent hover:text-accent">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Projects />

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
        <Reveal><h2 className="mb-10 text-3xl font-bold"><span className="gradient-text">Experience &amp; Achievements</span></h2></Reveal>
        <div className="space-y-6 border-l-2 border-border pl-6">
          {experience.map((e) => (
            <Reveal key={e.title}>
              <div className="relative">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full bg-accent" />
                <h3 className="font-semibold">{e.title}</h3>
                <p className="font-mono text-xs text-accent2">{e.track}</p>
                <p className="mt-2 text-muted">{e.text}</p>
              </div>
            </Reveal>
          ))}
          {hackathons.map((h) => (
            <Reveal key={h.name}>
              <div className="relative">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full bg-accent2" />
                <h3 className="font-semibold">{h.name}</h3>
                <p className="font-mono text-xs text-accent2">Hackathon · {h.date}</p>
                <p className="mt-2 text-muted">{h.org}</p>
              </div>
            </Reveal>
          ))}
          {certifications.map((c) => (
            <Reveal key={c.name}>
              <div className="relative">
                <span className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full bg-accent2" />
                <h3 className="font-semibold">{c.name}</h3>
                <p className="font-mono text-xs text-accent2">Certification · {c.platform} · {c.date}</p>
                <p className="mt-2 text-sm text-muted">Credential ID: {c.id}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="mx-auto max-w-5xl px-6 py-20">
        <Reveal>
          <h2 className="mb-10 text-3xl font-bold"><span className="gradient-text">Education</span></h2>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold">{education.school}</h3>
              <span className="font-mono text-sm text-muted">{education.years}</span>
            </div>
            <p className="mt-1 text-muted">{education.degree}</p>
            <p className="mt-3">CGPA: <span className="font-semibold text-accent">{education.cgpa}</span></p>
            <div className="mt-5 flex flex-wrap gap-2">
              {education.courses.map((c) => (
                <span key={c} className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">{c}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border py-10 text-center text-sm text-muted">
        © 2026 Kirtika Agrawal · Built with Next.js &amp; Tailwind
      </footer>
    </main>
  );
}
