import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import SkillProgress from '../components/SkillProgress';
import ProjectCard from '../components/ProjectCard';
import TimelineItem from '../components/TimelineItem';

const skills = [
  { skill: 'React & Next.js', percentage: 88, color: 'bg-emerald-400' },
  { skill: 'UI/UX Design', percentage: 76, color: 'bg-cyan-400' },
  { skill: 'Video Production', percentage: 92, color: 'bg-fuchsia-400' },
  { skill: 'Campaign Strategy', percentage: 81, color: 'bg-emerald-500' }
];

const projects = [
  {
    title: 'LaunchPad Marketing Site',
    description: 'Brand identity, landing page, and conversion-focused design for a finance startup.',
    category: 'Web Design',
    status: 'Live'
  },
  {
    title: 'EduConnect App UI',
    description: 'Interactive mobile experience for teachers and learners to collaborate remotely.',
    category: 'App Design',
    status: 'In progress'
  },
  {
    title: 'Social Campaign Reel',
    description: 'Modern storytelling video optimized for audience growth on social channels.',
    category: 'Video',
    status: 'Complete'
  }
];

const timeline = [
  { date: 'Jan 2026', title: 'Joined Funngro', description: 'Became part of the growing community of teen creators.' },
  { date: 'Mar 2026', title: 'First major client', description: 'Delivered a full marketing launch package for a SaaS brand.' },
  { date: 'May 2026', title: 'Mentor program', description: 'Started guiding new talents through product and design workflows.' }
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
                  TJ
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald-300/90">Teen Creator</p>
                  <h1 className="mt-3 text-4xl font-semibold text-white">Talia Johnson</h1>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Digital creator, web developer, and motion editor.</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">Active Projects</p>
                  <p className="mt-2 text-3xl font-semibold text-emerald-300">4</p>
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
                  {['Brand refresh concept', 'New mobile flow', 'Content strategy plan', 'Client review video'].map((task) => (
                    <div key={task} className="rounded-[28px] border border-white/10 bg-slate-900/70 p-5 text-sm text-slate-300 transition hover:border-emerald-500/20 hover:bg-slate-900/90">
                      <div className="flex items-center justify-between gap-3">
                        <p>{task}</p>
                        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs uppercase tracking-[0.22em] text-emerald-300">
                          Pending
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
