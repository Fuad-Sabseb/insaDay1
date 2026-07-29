export default function SectionHeading({ eyebrow, title, accent, align = "left", description }) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className="font-mono text-xs tracking-[0.3em] text-primary/80 uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-ink">
        {title} {accent && <span className="text-primary">{accent}</span>}
      </h2>
      {description && (
        <p
          className={`mt-4 text-muted max-w-2xl ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
