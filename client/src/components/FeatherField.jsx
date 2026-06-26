import { motion, useReducedMotion } from "framer-motion";

// Ambient feathers drifting upward — reinforces the "lift / new wings" motif.
const FEATHERS = [
  { left: "8%",  size: 16, dur: 11, delay: 0,   rotate: -20 },
  { left: "24%", size: 22, dur: 14, delay: 2.5, rotate: 12 },
  { left: "46%", size: 14, dur: 9,  delay: 1.2, rotate: -8 },
  { left: "63%", size: 26, dur: 16, delay: 3.4, rotate: 18 },
  { left: "82%", size: 18, dur: 12, delay: 0.8, rotate: -14 },
];

export default function FeatherField() {
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {FEATHERS.map((f, i) => (
        <motion.svg
          key={i}
          width={f.size} height={f.size} viewBox="0 0 24 24" fill="none"
          className="absolute text-plume-500/40 dark:text-plume-300/30"
          style={{ left: f.left, bottom: "-10%" }}
          initial={{ y: 0, opacity: 0, rotate: f.rotate }}
          animate={{ y: "-120vh", opacity: [0, 0.7, 0.7, 0], rotate: f.rotate + 20 }}
          transition={{ duration: f.dur, delay: f.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M20 4C9 6 5 13 5 19l2-2c1-7 6-10 13-11Z" fill="currentColor" />
          <path d="M7 17l10-10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        </motion.svg>
      ))}
    </div>
  );
}
