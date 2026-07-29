import { FaFacebookSquare, FaTwitterSquare, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { socials } from "../data/site";

const iconMap = {
  facebook: FaFacebookSquare,
  twitter: FaTwitterSquare,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  github: FaGithub,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-edge bg-elevated/60">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-lg text-ink">
            Fuad <span className="text-primary">Sabseb</span>
          </p>
          <p className="font-mono text-xs text-muted mt-1">Full-Stack Developer &amp; Data Scientist</p>
        </div>

        <div className="flex items-center gap-5">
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

        <p className="font-mono text-xs text-muted">© 2026 Fuad. All rights reserved.</p>
      </div>
    </footer>
  );
}
