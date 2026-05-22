import { motion } from 'framer-motion';

function StatCounter({ value, label }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="glass-card rounded-[28px] border border-white/10 p-6 text-center shadow-glass">
      <p className="text-4xl font-semibold text-emerald-300">{value}</p>
      <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-400">{label}</p>
    </motion.div>
  );
}

export default StatCounter;
