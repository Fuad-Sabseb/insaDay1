import { Link } from "react-router-dom";
import { FaFacebookSquare, FaTwitterSquare, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import Terminal from "../components/Terminal";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { socials } from "../data/site";
import { skillGroups } from "../data/skills";
import { projects } from "../data/projects";

const iconMap = {
  facebook: FaFacebookSquare,
  twitter: FaTwitterSquare,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  github: FaGithub,
};

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center px-6 pt-28 pb-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center w-full">
          <div>
            <p className="font-mono text-sm text-primary/90 tracking-[0.25em] uppercase mb-4">
              Hello, I&apos;m
            </p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-ink leading-[1.05]">
              Fuad<span className="text-primary">.</span>
            </h1>
            <p className="mt-6 text-lg text-muted max-w-lg">
              A full-stack developer and data scientist who turns ideas into
              interactive products — from web apps to Telegram Mini Apps.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-void font-semibold hover:shadow-glow transition-all"
              >
                Hire Me
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-edge text-ink font-semibold hover:border-primary hover:text-primary transition-colors"
              >
                My Work
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-5">
              {socials.map(({ name, href, icon }) => {
                const Icon = iconMap[icon];
                return (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="text-2xl text-muted hover:text-primary transition-all hover:-translate-y-1"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <Terminal />
          </div>
        </div>
      </section>

      {/* Quick skills strip */}
      <section className="px-6 py-20 border-t border-edge">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeading eyebrow="Stack" title="Tools I reach" accent="for" />
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillGroups.map((group, i) => (
              <Reveal key={group.label} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-edge bg-surface/60 p-5">
                  <p className="font-mono text-xs text-primary/80 mb-3">./{group.prompt}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-elevated border border-edge text-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="px-6 py-20 border-t border-edge">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow="Selected work" title="Recent" accent="builds" />
              <Link
                to="/projects"
                className="font-mono text-sm text-primary inline-flex items-center gap-1 hover:gap-2 transition-all"
              >
                View all <FiArrowRight />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full rounded-2xl border border-edge bg-surface/60 p-6 hover:border-primary/60 hover:shadow-glow-soft transition-all"
                >
                  <p className="font-mono text-xs text-accent">{p.tag}</p>
                  <h3 className="font-display text-xl mt-2 text-ink group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted line-clamp-3">{p.description}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
