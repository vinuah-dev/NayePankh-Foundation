import { motion } from "framer-motion";
import CountUp from "./CountUp.jsx";

export default function StatCard({ icon: Icon, label, value, suffix = "", accent = "plume" }) {
  const ring = accent === "marigold" ? "text-marigold-500" : "text-plume-500";
  const isNum = typeof value === "number";
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="card flex items-center gap-4"
    >
      {Icon && (
        <div className={`grid h-12 w-12 place-items-center rounded-xl bg-plume-50 dark:bg-white/5 ${ring}`}>
          <Icon size={22} />
        </div>
      )}
      <div>
        <p className="font-display text-2xl font-bold">{isNum ? <CountUp to={value} suffix={suffix} /> : value}</p>
        <p className="text-sm text-ink-mute dark:text-paper/60">{label}</p>
      </div>
    </motion.div>
  );
}
