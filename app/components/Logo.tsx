const MIRRORED = "VERDES.".split("");

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-mono font-bold uppercase tracking-tight ${className}`}
    >
      <span className="text-ink">PECAS</span>
      <span className="inline-flex text-acid">
        {MIRRORED.map((char, i) => (
          <span key={i} className="inline-block [transform:scaleX(-1)]">
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
