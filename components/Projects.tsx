import Reveal from "./Reveal";
import { projects } from "@/lib/data";

// Set to true once you've confirmed your role in the Reel-It-In team project.
const SHOW_REEL_IT_IN = false;

export default function Projects() {
  const list = projects.filter((p) => SHOW_REEL_IT_IN || p.title !== "Reel-It-In");
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <Reveal>
        <h2 className="mb-10 text-3xl font-bold">
          <span className="gradient-text">Projects</span>
        </h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((p) => (
          <Reveal key={p.title}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl">
              <div className="mb-2 flex items-center gap-2">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                {p.badge && (
                  <span className="rounded-full bg-accent2/15 px-2 py-0.5 text-xs text-accent2">{p.badge}</span>
                )}
              </div>
              <p className="mb-4 text-muted">{p.description}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-4 text-sm font-medium">
                <a href={p.github} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                  GitHub ↗
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                    Live site ↗
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
