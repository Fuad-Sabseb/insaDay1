import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="px-6 pt-32 pb-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Latest"
            accent="projects"
            description="A mix of full-stack apps, Telegram tooling, and backend APIs — each one built to ship, not just to demo."
          />
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6 auto-rows-[220px]">
          {projects.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 0.06}
              className={p.size === "lg" ? "md:col-span-2 md:row-span-1" : ""}
            >
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-edge bg-surface/60 p-7 transition-all hover:border-primary/60 hover:shadow-glow-soft"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity opacity-0 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-widest text-accent uppercase">
                      {p.tag}
                    </span>
                    <FiArrowUpRight className="text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="font-display text-2xl mt-3 text-ink group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted max-w-md">{p.description}</p>
                </div>

                <div className="relative mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-mono px-2 py-1 rounded-md bg-elevated border border-edge text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
