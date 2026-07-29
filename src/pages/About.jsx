import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/skills";
import profilePhoto from "../assets/fuad.png";

const stats = [
  { label: "Focus", value: "Full-Stack + AI" },
  { label: "Based in", value: "Ethiopia" },
  { label: "Status", value: "Open to work" },
];

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <section className="px-6 pt-32 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[280px_1fr] gap-14">
          <Reveal className="md:sticky md:top-28 self-start">
            <div className="rounded-2xl border border-edge bg-surface/60 p-6">
              <div className="w-full aspect-square rounded-xl border border-edge overflow-hidden">
  <img
    src={profilePhoto}
    alt="Fuad Sabseb"
    className="w-full h-full object-cover"
  />
</div>
              <div className="mt-6 space-y-4">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-sm">
                    <span className="font-mono text-muted">{s.label}</span>
                    <span className="text-ink font-medium text-right">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading eyebrow="About" title="Who" accent="I am" />
            </Reveal>

            <Reveal delay={0.1} className="mt-6 space-y-5 text-muted leading-relaxed max-w-2xl">
              <p>
                I&apos;m Fuad Sabseb, a software engineering student passionate about
                building innovative solutions through technology. My interests span
                software development, artificial intelligence, data science, and
                intelligent systems — I enjoy turning ideas into practical
                applications that solve real problems.
              </p>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="more"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5 overflow-hidden"
                  >
                    <p>
                      As a continuous learner, I actively explore modern
                      technologies, languages, and frameworks to strengthen my
                      technical expertise — especially where AI, machine learning,
                      and software engineering intersect to improve efficiency,
                      decision-making, and user experience.
                    </p>
                    <p>
                      Beyond code, I value problem-solving, teamwork, and steady
                      improvement. Whether it&apos;s an academic project, a personal
                      build, or a collaborative effort, I aim to write clean,
                      efficient, and scalable solutions.
                    </p>
                    <p>
                      My goal is to contribute to meaningful technology projects
                      while growing as an engineer and AI practitioner — building
                      things that make a real difference.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={() => setExpanded((v) => !v)}
                className="font-mono text-sm px-5 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-void transition-colors"
              >
                {expanded ? "Read Less" : "Read More"}
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 border-t border-edge" id="skills">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionHeading eyebrow="Capabilities" title="My" accent="skills" />
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {skillGroups.map((group, i) => (
              <Reveal key={group.label} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-edge bg-surface/60 p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-lg text-ink">{group.label}</h3>
                    <span className="font-mono text-xs text-muted">./{group.prompt}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-elevated border border-edge text-muted hover:text-primary hover:border-primary/60 transition-colors"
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
    </>
  );
}
 