"use client";
import { motion, useReducedMotion } from "framer-motion";

// Glass shutter: frosted slats lift away in sequence as a section scrolls into view
export default function FadeIn({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div className="relative" initial="closed" whileInView="open" viewport={{ once: true, amount: 0.15 }}>
      {children}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10 flex overflow-hidden">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="h-full flex-1 border-r border-white/20 bg-gradient-to-br from-white/15 via-slate-900/40 to-blue-500/20 backdrop-blur-md"
            variants={{ closed: { y: "0%", opacity: 1 }, open: { y: "-101%", opacity: 0 } }}
            transition={{ duration: 0.8, delay: i * 0.09, ease: [0.76, 0, 0.24, 1] }}
          />
        ))}
      </div>
    </motion.div>
  );
}
