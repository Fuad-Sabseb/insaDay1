import { useEffect, useState } from "react";
import { roles } from "../data/site";

export default function Terminal() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | pausing | deleting

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;

    if (phase === "typing") {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setPhase("pausing"), 1200);
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 900);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(text.slice(0, -1)), 30);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, roleIndex]);

  return (
    <div className="w-full max-w-md rounded-xl border border-edge bg-surface/80 backdrop-blur-xl shadow-glow-soft overflow-hidden animate-float">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-edge bg-elevated/80">
        <span className="w-3 h-3 rounded-full bg-red-400/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <span className="w-3 h-3 rounded-full bg-green-400/80" />
        <span className="ml-3 font-mono text-xs text-muted">whoami.sh</span>
      </div>

      <div className="p-5 font-mono text-sm leading-relaxed">
        <p className="text-muted">
          <span className="text-primary">Fuad</span>:<span className="text-accent">~</span>$ whoami
        </p>
        <p className="mt-1 text-ink">Fuad Sabseb</p>

        <p className="mt-4 text-muted">
          <span className="text-primary">Fuad</span>:<span className="text-accent">~</span>$ ./role --current
        </p>
        <p className="mt-1 text-ink min-h-[1.5em]">
          {text}
          <span className="inline-block w-[2px] h-[1em] bg-primary ml-0.5 translate-y-[2px] animate-blink" />
        </p>

        <p className="mt-4 text-muted">
          <span className="text-primary">Fuad</span>:<span className="text-accent">~</span>$ status
        </p>
        <p className="mt-1 text-emerald-400">✓ available for freelance &amp; full-time roles</p>
      </div>
    </div>
  );
}
