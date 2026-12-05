import { motion } from 'framer-motion';

export function Loader() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--background)] backdrop-blur-2xl"
    >
      <div className="relative flex items-center justify-center">
        {/* CSS-driven rings keep the exit animation free to finish. */}
        <div className="w-28 h-28 rounded-full border-2 border-dashed border-[var(--accent-cyan)] shadow-[0_0_40px_rgba(56,189,248,0.3)] animate-spin" />
        <div className="absolute w-36 h-36 rounded-full border border-solid border-[var(--accent-violet)] animate-[spin_3s_linear_infinite_reverse]" />

        {/* DS Logo */}
        <div className="absolute flex items-center justify-center">
          <span className="text-3xl font-extrabold tracking-widest text-gradient font-sans">
            DS
          </span>
        </div>
      </div>

      {/* Loading Text */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-8 text-center"
      >
        <div className="font-mono text-xs tracking-widest text-[var(--accent-cyan)] uppercase font-semibold">
          DION STACEY SELLAR
        </div>
        <div className="text-sm text-[var(--text-muted)] font-mono mt-1 flex items-center gap-2">
          <span>Initializing Liquid Glass System</span>
          <span className="inline-flex w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] animate-ping" />
        </div>
      </motion.div>
    </motion.div>
  );
}
