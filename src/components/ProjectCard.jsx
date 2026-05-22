import { motion } from 'framer-motion';

function ProjectCard({ title, description, category, status }) {
  return (
    <motion.article whileHover={{ y: -8 }} className="glass-card rounded-[32px] border border-white/10 p-6 shadow-glass transition-all duration-300 hover:border-emerald-500/20">
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-2xl bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-emerald-300 shadow-sm">
          {category}
        </span>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{status}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      <button className="mt-6 inline-flex rounded-full bg-emerald-500/20 px-5 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/30 hover:text-white">
        View details
      </button>
    </motion.article>
  );
}

export default ProjectCard;
