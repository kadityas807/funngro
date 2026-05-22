import { motion } from 'framer-motion';

function TestimonialCard({ quote, name, role, company }) {
  return (
    <motion.article whileHover={{ y: -8 }} className="glass-card rounded-[28px] border border-white/10 p-7 shadow-glass">
      <p className="text-slate-200">“{quote}”</p>
      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="font-semibold text-white">{name}</p>
        <p className="text-sm text-slate-400">{role} · {company}</p>
      </div>
    </motion.article>
  );
}

export default TestimonialCard;
