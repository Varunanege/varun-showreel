import { useMemo } from "react";

export default function FloatingParticles({ count = 28 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: `${1 + Math.random() * 3}px`,
        alpha: 0.15 + Math.random() * 0.35,
        duration: `${10 + Math.random() * 18}s`,
        delay: `${-Math.random() * 20}s`,
        drift: `${(Math.random() - 0.5) * 60}px`,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-particle"
          style={{
            "--left": p.left,
            "--size": p.size,
            "--alpha": p.alpha,
            "--duration": p.duration,
            "--delay": p.delay,
            "--drift": p.drift,
            left: p.left,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
