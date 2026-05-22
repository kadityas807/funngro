import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Features', path: '/#features', anchor: true },
  { label: 'Creators', path: '/#creators', anchor: true }
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="inline-flex items-center gap-3 text-lg font-semibold text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-3xl bg-emerald-500/15 text-emerald-300 shadow-glass">
            <span className="text-xl font-bold">F</span>
          </span>
          Funngro
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) =>
            item.anchor ? (
              <a key={item.label} href={item.path} className="text-sm font-medium transition hover:text-emerald-300 text-slate-300">
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition hover:text-emerald-300 ${isActive ? 'text-emerald-300' : 'text-slate-300'}`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/dashboard"
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
          >
            Visit Dashboard
          </Link>
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-slate-900/70 text-slate-200 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="border-t border-white/10 bg-slate-950/95 px-6 pb-5 md:hidden"
          >
            <div className="space-y-3 pt-4">
              {navItems.map((item) =>
                item.anchor ? (
                  <a
                    key={item.label}
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/5 hover:text-emerald-300"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="block rounded-2xl bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                Visit Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
