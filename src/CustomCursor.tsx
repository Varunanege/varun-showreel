import { motion } from "framer-motion";

type CursorProps = {
  x: number;
  y: number;
  hovered: boolean;
};

export default function CustomCursor({ x, y, hovered }: CursorProps) {
  return (
    <>
      {/* Outer glow */}
      <motion.div
        className="pointer-events-none fixed z-[60] hidden h-28 w-28 rounded-full mix-blend-screen md:block"
        animate={{
          x: x - 56,
          y: y - 56,
          scale: hovered ? 1.5 : 1,
          background: hovered
            ? "radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(125, 211, 252, 0.12) 0%, transparent 70%)",
        }}
        transition={{ type: "spring", stiffness: 140, damping: 22, mass: 0.3 }}
        style={{ filter: "blur(12px)" }}
      />
      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed z-[61] hidden h-3 w-3 rounded-full md:block"
        animate={{
          x: x - 6,
          y: y - 6,
          scale: hovered ? 2.2 : 1,
          backgroundColor: hovered
            ? "rgba(139, 92, 246, 0.7)"
            : "rgba(125, 211, 252, 0.6)",
          boxShadow: hovered
            ? "0 0 20px rgba(139, 92, 246, 0.5)"
            : "0 0 14px rgba(125, 211, 252, 0.4)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 32, mass: 0.12 }}
      />
      {/* Trail ring */}
      <motion.div
        className="pointer-events-none fixed z-[59] hidden h-8 w-8 rounded-full border md:block"
        animate={{
          x: x - 16,
          y: y - 16,
          scale: hovered ? 1.8 : 1,
          borderColor: hovered
            ? "rgba(139, 92, 246, 0.3)"
            : "rgba(125, 211, 252, 0.2)",
          boxShadow: hovered
            ? "0 0 28px rgba(139, 92, 246, 0.18)"
            : "0 0 18px rgba(125, 211, 252, 0.1)",
        }}
        transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.2 }}
      />
    </>
  );
}
