import { motion } from "framer-motion";
import { useRef, useState } from "react";

export type Project = {
  title: string;
  type: string;
  video: string;
  color: string;
};

type Props = {
  project: Project;
  index: number;
  onOpen: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
};

export default function ProjectTile({ project, index, onOpen, onHoverStart, onHoverEnd }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [hovering, setHovering] = useState(false);

  return (
    <motion.button
      initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(16px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      onClick={onOpen}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rotateX: -py * 8, rotateY: px * 10 });
      }}
      onPointerEnter={() => {
        setHovering(true);
        onHoverStart?.();
        videoRef.current?.play().catch(() => undefined);
      }}
      onPointerLeave={() => {
        setTilt({ rotateX: 0, rotateY: 0 });
        setHovering(false);
        onHoverEnd?.();
        if (videoRef.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      }}
      className="group relative aspect-[16/10] w-full cursor-none overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] text-left outline-none transition-[border-color,box-shadow] duration-[250ms] hover:border-cyan-200/40 hover:shadow-[0_32px_120px_rgba(56,189,248,0.12)] focus-visible:ring-1 focus-visible:ring-cyan-300/40"
      style={{ perspective: 900 }}
    >
      <motion.div
        animate={tilt}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="h-full w-full will-change-transform"
      >
        {/* Video */}
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out"
          style={{
            opacity: hovering ? 1 : 0.5,
            transform: hovering ? "scale(1.06)" : "scale(1)",
          }}
          src={project.video}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030108] via-[#030108]/40 to-transparent" />

        {/* Colored accent glow */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at 50% 80%, ${project.color}15, transparent 60%)`,
          }}
        />

        {/* Glow ring on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 ring-1 ring-inset ring-cyan-200/40 transition-opacity duration-[250ms] group-hover:opacity-100" />

        {/* Text content */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <motion.p
            animate={{ y: hovering ? 0 : 4, opacity: hovering ? 1 : 0.6 }}
            transition={{ duration: 0.25 }}
            className="mb-1.5 text-[0.65rem] uppercase tracking-[0.3em] font-medium"
            style={{ color: project.color }}
          >
            {project.type}
          </motion.p>
          <motion.h3
            animate={{ y: hovering ? 0 : 2 }}
            transition={{ duration: 0.25 }}
            className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl"
          >
            {project.title}
          </motion.h3>
        </div>

        {/* Play icon on hover */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: hovering ? 1 : 0, scale: hovering ? 1 : 0.6 }}
          transition={{ duration: 0.25 }}
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl"
        >
          <svg width="18" height="20" viewBox="0 0 18 20" fill="white">
            <path d="M0 0L18 10L0 20V0Z" />
          </svg>
        </motion.div>
      </motion.div>
    </motion.button>
  );
}
