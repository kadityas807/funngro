import { motion } from 'framer-motion';

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="glass-card group overflow-hidden rounded-[28px] border border-white/10 p-7 shadow-glass transition-all duration-300"
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-300 shadow-lg shadow-emerald-500/10">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-semibold text-white transition group-hover:text-emerald-300">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
    </motion.article>
  );
}

export default FeatureCard;
