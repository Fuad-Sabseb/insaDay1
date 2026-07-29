import { useState } from "react";
import { FiMail, FiMapPin, FiSend, FiCheckCircle } from "react-icons/fi";
import { FaFacebookSquare, FaTwitterSquare, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { socials } from "../data/site";

const iconMap = {
  facebook: FaFacebookSquare,
  twitter: FaTwitterSquare,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  github: FaGithub,
};

const CONTACT_EMAIL = "fuad.sabseb@example.com";

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="font-mono text-xs text-muted uppercase tracking-wider">{label}</span>
      <input
        {...props}
        className="mt-2 w-full rounded-lg bg-elevated border border-edge px-4 py-3 text-ink placeholder:text-muted/50 focus:border-primary focus:outline-none transition-colors"
      />
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.firstName} ${form.lastName}`.trim());
    const body = encodeURIComponent(`${form.message}\n\n— ${form.firstName} ${form.lastName} (${form.email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="px-6 pt-32 pb-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading eyebrow="Get in touch" title="Let's" accent="build something" />
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-[1fr_1.4fr] gap-8">
          <Reveal delay={0.05}>
            <div className="h-full rounded-2xl border border-edge bg-surface/60 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <FiMail className="text-primary text-xl" />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink hover:text-primary transition-colors break-all">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <FiMapPin className="text-primary text-xl" />
                  <span className="text-ink">Ethiopia · Remote-friendly</span>
                </div>

                <p className="mt-6 text-sm text-muted leading-relaxed">
                  Have a project, an idea, or an open role? Send a message and I&apos;ll
                  get back to you as soon as I can.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-5">
                {socials.map(({ name, href, icon }) => {
                  const Icon = iconMap[icon];
                  return (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      className="text-xl text-muted hover:text-primary transition-all hover:-translate-y-1"
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="rounded-2xl border border-edge bg-surface/60 p-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label="First name"
                  type="text"
                  required
                  value={form.firstName}
                  onChange={update("firstName")}
                  placeholder="Fuad"
                />
                <Field
                  label="Last name"
                  type="text"
                  required
                  value={form.lastName}
                  onChange={update("lastName")}
                  placeholder="Sabseb"
                />
              </div>

              <Field
                label="Email"
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                placeholder="you@example.com"
              />

              <label className="block">
                <span className="font-mono text-xs text-muted uppercase tracking-wider">Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell me about your project..."
                  className="mt-2 w-full rounded-lg bg-elevated border border-edge px-4 py-3 text-ink placeholder:text-muted/50 focus:border-primary focus:outline-none transition-colors resize-none"
                />
              </label>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary text-void font-semibold hover:shadow-glow transition-all"
              >
                {sent ? (
                  <>
                    <FiCheckCircle /> Opening your mail app…
                  </>
                ) : (
                  <>
                    <FiSend /> Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
