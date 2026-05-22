import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/95 px-6 py-10 text-slate-400 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Aditya — Frontend Developer</h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">
            Frontend Developer & AI/ML student. Building responsive React apps, polished UI, and data-driven dashboards for startups.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link to="/" className="hover:text-emerald-300">
            Home
          </Link>
          <Link to="/dashboard" className="hover:text-emerald-300">
            Dashboard
          </Link>
          <a href="#features" className="hover:text-emerald-300">
            Features
          </a>
        </div>
      </div>
      <div className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        © 2026 Aditya. Frontend Developer & AI/ML Student.
      </div>
    </footer>
  );
}

export default Footer;
