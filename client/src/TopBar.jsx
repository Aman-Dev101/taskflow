import { motion } from "motion/react";

export default function TopBar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-b border-slate-800 bg-slate-900 px-6 py-4"
    >
      <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
        TaskFlow
      </span>
    </motion.nav>
  );
}