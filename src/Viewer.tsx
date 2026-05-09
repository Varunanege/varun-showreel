import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "./ProjectTile";
import MagneticButton from "./MagneticButton";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function Viewer({ project, onClose }: Props) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="viewer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-2xl sm:p-8"
          onClick={onClose}
        >
          <motion.div
            key="viewer-content"
            initial={{ scale: 0.82, y: 50, opacity: 0, filter: "blur(24px)" }}
            animate={{ scale: 1, y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ scale: 0.92, y: 20, opacity: 0, filter: "blur(16px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a0816] shadow-[0_60px_200px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="aspect-video w-full bg-black object-cover"
            />

            {/* Info bar */}
            <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] p-5 sm:p-6">
              <div>
                <p
                  className="text-[0.65rem] uppercase tracking-[0.3em] font-medium"
                  style={{ color: project.color }}
                >
                  {project.type}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h3>
              </div>
              <MagneticButton variant="secondary" className="px-5 py-2.5" onClick={onClose}>
                Close
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
