import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import SkillProgress from '../components/SkillProgress';
import ProjectCard from '../components/ProjectCard';
import TimelineItem from '../components/TimelineItem';

const skills = [
  { skill: 'React.js', percentage: 92, color: 'bg-emerald-400' },
  { skill: 'Tailwind CSS', percentage: 88, color: 'bg-cyan-400' },
  { skill: 'JavaScript (ES6+)', percentage: 95, color: 'bg-fuchsia-400' },
  { skill: 'UI/UX Design', percentage: 82, color: 'bg-emerald-500' },
  { skill: 'Responsive Design', percentage: 90, color: 'bg-emerald-400' },
  { skill: 'Python', percentage: 75, color: 'bg-cyan-400' },
  { skill: 'AI/ML Fundamentals', percentage: 70, color: 'bg-fuchsia-400' }
];

const projects = [
  {
    title: 'Startup Landing Page',
    description: 'Responsive, conversion-focused landing page built with React and Tailwind for a seed-stage fintech startup.',
    category: 'Web',
    status: 'Live'
  },
  {
    title: 'AI Dashboard UI',
    description: 'Design and implementation of an interactive dashboard to monitor ML models and metrics.',
    category: 'Design',
    status: 'In progress'
  },
  {
    title: 'College Event Website',
    description: 'Event site with schedules, speaker profiles, and ticketing flows for a campus tech fest.',
    category: 'Web',
    status: 'Complete'
  },
  {
    title: 'Social Media Campaign Design',
    description: 'Creative assets and motion snippets for a product launch optimized for short-form video.',
    category: 'Creative',
    status: 'Complete'
  },
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio showcasing projects, case studies, and a lightweight CMS for updates.',
    category: 'Web',
    status: 'Live'
  },
  {
    title: 'Mobile App UI',
    description: 'High-fidelity mobile screens and interactive prototype for a social learning app.',
    category: 'App',
    status: 'In progress'
  }
];

const timeline = [
  { date: 'Sep 2020', title: 'Started frontend development', description: 'Built first static sites and learned core web fundamentals.' },
  { date: 'Apr 2021', title: 'First React project', description: 'Developed a React-based portfolio and interactive UI components.' },
  { date: 'Jul 2023', title: 'AI/ML specialization', description: 'Enrolled in AI & ML courses as part of BTech CSE specialization.' },
  { date: 'Dec 2024', title: 'Completed UI/UX projects', description: 'Delivered multiple UI/UX projects with measurable improvements.' },
  { date: 'Mar 2026', title: 'Startup-style concepts', description: 'Built polished landing pages and dashboards for early-stage startups.' }
];

const tasks = [
  { label: 'Dashboard redesign', status: 'In progress' },
  { label: 'Landing page optimization', status: 'In review' },
  { label: 'Responsive fixes', status: 'In progress' },
  { label: 'UI component improvements', status: 'Todo' },
  { label: 'Social media creative assets', status: 'Todo' }
];

function DashboardPage() {
  return (
    <section className="px-6 pb-24 pt-10 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[320px_1fr]">
        <Sidebar />
        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="glass-card rounded-[40px] border border-white/10 p-8 shadow-glass"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-5">
                <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-emerald-500/10 text-3xl font-semibold tracking-[0.06em] text-emerald-300 shadow-inner">
                  AD
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald-300/90">Frontend Developer</p>
                  <h1 className="mt-3 text-4xl font-semibold text-white">Aditya</h1>
                  <p className="mt-2 text-sm leading-6 text-slate-400">BTech CSE (AI & ML) — building responsive React apps and AI-assisted interfaces focused on usability and performance.</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">Active Projects</p>
                  <p className="mt-2 text-3xl font-semibold text-emerald-300">6</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">Client Rating</p>
                  <p className="mt-2 text-3xl font-semibold text-emerald-300">4.9/5</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }} className="space-y-6">
              <div className="glass-card rounded-[40px] border border-white/10 p-8 shadow-glass">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Skills progress</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">Level up your toolkit</h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300">Growth path</span>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {skills.map((skill) => (
                    <SkillProgress key={skill.skill} {...skill} />
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-[40px] border border-white/10 p-8 shadow-glass">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Portfolio showcase</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">Selected projects</h2>
                  </div>
                  <span className="text-sm text-slate-400">Recent work</span>
                </div>
                <div className="mt-8 grid gap-6 lg:grid-cols-3">
                  {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-6">
              <div className="glass-card rounded-[40px] border border-white/10 p-8 shadow-glass">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Experience timeline</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">Career highlights</h2>
                  </div>
                </div>
                <div className="mt-8 space-y-5">
                  {timeline.map((item) => (
                    <TimelineItem key={item.date} {...item} />
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-[40px] border border-white/10 p-8 shadow-glass">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Task application</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">Task board</h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300">4 open</span>
                </div>
                <div className="mt-8 space-y-4">
                  {tasks.map((task) => (
                    <div key={task.label} className="rounded-[28px] border border-white/10 bg-slate-900/70 p-5 text-sm text-slate-300 transition hover:border-emerald-500/20 hover:bg-slate-900/90">
                      <div className="flex items-center justify-between gap-3">
                        <p>{task.label}</p>
                        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs uppercase tracking-[0.22em] text-emerald-300">
                          {task.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
