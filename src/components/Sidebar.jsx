import { NavLink } from 'react-router-dom';
import { Home, Briefcase, Layers, MapPin, CheckSquare } from 'lucide-react';

const items = [
  { label: 'Overview', icon: Home },
  { label: 'Skills', icon: Briefcase },
  { label: 'Projects', icon: Layers },
  { label: 'Timeline', icon: MapPin },
  { label: 'Tasks', icon: CheckSquare }
];

function Sidebar() {
  return (
    <aside className="glass-card sticky top-6 hidden h-fit shrink-0 rounded-[32px] border border-white/10 p-6 shadow-glass lg:block">
      <p className="text-xs uppercase tracking-[0.28em] text-emerald-300/80">Quick navigation</p>
      <div className="mt-6 space-y-3">
        {items.map(({ label, icon: Icon }) => (
          <NavLink
            key={label}
            to="#"
            className="flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-emerald-500/10 hover:text-emerald-300"
          >
            <Icon className="h-4 w-4 text-emerald-300" />
            {label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
