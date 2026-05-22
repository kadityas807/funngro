function TimelineItem({ date, title, description }) {
  return (
    <div className="relative pl-6">
      <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-500/20" />
      <div className="glass-card rounded-[28px] border border-white/10 p-5 shadow-glass">
        <p className="text-xs uppercase tracking-[0.24em] text-emerald-300/90">{date}</p>
        <h4 className="mt-3 font-semibold text-white">{title}</h4>
        <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
      </div>
    </div>
  );
}

export default TimelineItem;
