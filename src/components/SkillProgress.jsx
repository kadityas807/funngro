function SkillProgress({ skill, percentage, color }) {
  return (
    <div className="glass-card rounded-[28px] border border-white/10 p-5 shadow-glass">
      <div className="flex items-center justify-between gap-4">
        <p className="font-semibold text-white">{skill}</p>
        <span className="text-sm text-slate-400">{percentage}%</span>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${color} shadow-lg shadow-emerald-500/20`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export default SkillProgress;
