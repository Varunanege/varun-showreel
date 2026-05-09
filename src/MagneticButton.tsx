import { motion } from "framer-motion";
import { useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  variant?: "primary" | "secondary" | "ghost";
};

export default function MagneticButton({
  children,
  className = "",
  onClick,
  onHoverStart,
  onHoverEnd,
  variant = "primary",
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const baseClasses =
    variant === "primary"
      ? "border-white/15 bg-white/[0.06] shadow-[0_0_40px_rgba(83,93,255,0.18)] hover:border-cyan-200/50 hover:shadow-[0_0_65px_rgba(125,211,252,0.22)]"
      : variant === "secondary"
      ? "border-white/10 bg-transparent hover:border-violet-300/45 hover:shadow-[0_0_50px_rgba(139,92,246,0.18)]"
      : "border-transparent bg-transparent hover:bg-white/[0.04]";

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({
          x: (e.clientX - rect.left - rect.width / 2) * 0.25,
          y: (e.clientY - rect.top - rect.height / 2) * 0.25,
        });
      }}
      onPointerEnter={() => onHoverStart?.()}
      onPointerLeave={() => {
        setPos({ x: 0, y: 0 });
        onHoverEnd?.();
      }}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.4 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative isolate cursor-none overflow-hidden rounded-full border px-7 py-3.5 text-sm font-medium tracking-[0.06em] text-white backdrop-blur-xl transition-[border-color,box-shadow] duration-[250ms] ${baseClasses} ${className}`}
    >
      <span className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-[250ms] group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_0%,rgba(125,211,252,0.35),transparent_48%),linear-gradient(135deg,rgba(99,102,241,0.4),rgba(168,85,247,0.24))]" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
