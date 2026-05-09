import { useEffect, useRef } from "react";

type ClickEffectProps = {
  soundEnabled: boolean;
  onFeedback?: () => void;
};

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

function playSoftClick() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;

  const ctx = new Ctx();
  const t = ctx.currentTime;

  // Layer 1: soft tonal click
  const osc1 = ctx.createOscillator();
  const g1 = ctx.createGain();
  const f1 = ctx.createBiquadFilter();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(720, t);
  osc1.frequency.exponentialRampToValueAtTime(340, t + 0.08);
  f1.type = "lowpass";
  f1.frequency.value = 1600;
  g1.gain.setValueAtTime(0.0001, t);
  g1.gain.exponentialRampToValueAtTime(0.028, t + 0.008);
  g1.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  osc1.connect(f1);
  f1.connect(g1);
  g1.connect(ctx.destination);
  osc1.start(t);
  osc1.stop(t + 0.13);

  // Layer 2: subtle harmonic overtone
  const osc2 = ctx.createOscillator();
  const g2 = ctx.createGain();
  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(1200, t);
  osc2.frequency.exponentialRampToValueAtTime(600, t + 0.06);
  g2.gain.setValueAtTime(0.0001, t);
  g2.gain.exponentialRampToValueAtTime(0.012, t + 0.005);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  osc2.connect(g2);
  g2.connect(ctx.destination);
  osc2.start(t);
  osc2.stop(t + 0.09);
}

export default function ClickEffect({ soundEnabled, onFeedback }: ClickEffectProps) {
  const lastClick = useRef(0);

  useEffect(() => {
    const handleClick = (event: PointerEvent) => {
      const now = Date.now();
      if (now - lastClick.current < 50) return; // debounce
      lastClick.current = now;

      onFeedback?.();
      if (soundEnabled) playSoftClick();

      // Main ripple glow
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);

      // Secondary ring
      const ring = document.createElement("span");
      ring.className = "click-ripple-ring";
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;
      document.body.appendChild(ring);

      // Particles
      const particleCount = 8;
      for (let i = 0; i < particleCount; i++) {
        const p = document.createElement("span");
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.4;
        const dist = 40 + Math.random() * 70;
        p.className = "click-particle";
        p.style.left = `${event.clientX}px`;
        p.style.top = `${event.clientY}px`;
        p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        p.style.setProperty("--size", `${1.5 + Math.random() * 2.5}px`);
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 700);
      }

      setTimeout(() => { ripple.remove(); ring.remove(); }, 700);
    };

    window.addEventListener("pointerdown", handleClick, { passive: true });
    return () => window.removeEventListener("pointerdown", handleClick);
  }, [onFeedback, soundEnabled]);

  return null;
}
