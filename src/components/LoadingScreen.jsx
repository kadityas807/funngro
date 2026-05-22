import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <motion.div
      className="flex min-h-screen items-center justify-center bg-slate-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center shadow-glass">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-300 shadow-xl shadow-emerald-500/10">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-300/60 border-t-transparent" />
        </div>
        <p className="max-w-xs text-sm text-slate-300">Building a premium experience for teen talent and startups.</p>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
