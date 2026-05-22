import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Laptop, Smartphone, Video, MessageCircle } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import StatCounter from '../components/StatCounter';
import TestimonialCard from '../components/TestimonialCard';

const featureList = [
  {
    icon: Laptop,
    title: 'Website Development',
    description: 'Premium sites for startups, portfolios, and digital brands that impress stakeholders.'
  },
  {
    icon: Smartphone,
    title: 'App Development',
    description: 'Fast, polished mobile and web applications built by motivated young creators.'
  },
  {
    icon: Video,
    title: 'Video Editing',
    description: 'Story-driven media, social clips, and brand videos crafted for modern audiences.'
  },
  {
    icon: MessageCircle,
    title: 'Social Media Management',
    description: 'Campaigns, content, and audience growth strategies tuned for youth-first brands.'
  }
];

const testimonials = [
  {
    quote: 'Funngro helped us scale our outreach with talented student creatives and the experience was exceptional.',
    name: 'Mara Patel',
    role: 'Head of Growth',
    company: 'Pulse Labs'
  },
  {
    quote: 'The dashboard looks amazing, and the talent pipeline is fast, reliable, and future-ready.',
    name: 'Jonas Reed',
    role: 'Product Lead',
    company: 'Lumina Ventures'
  },
  {
    quote: 'Teen developers delivered polished results in days, not weeks. This is the new standard.',
    name: 'Sienna Wong',
    role: 'Operations Director',
    company: 'Nova Creative'
  }
];

const categories = ['Developers', 'Designers', 'Video Editors', 'Social Strategists', 'Marketing Creators'];

const brands = ['Nova Labs', 'Pulse', 'RiseWave', 'SparkNote', 'Visionary'];

function LandingPage() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-200">
                Frontend Developer • AI/ML Student
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl">
                Building polished frontend experiences for startups
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                I'm Aditya — a frontend developer and AI/ML student (BTech CSE, AI/ML). I design responsive React interfaces and AI-assisted dashboards for modern startups.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                View My Work
              </Link>
              <a
                href="#creators"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:text-emerald-300"
              >
                Explore My Work
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="glass-card rounded-[28px] border border-white/10 p-6 shadow-glass">
                <p className="text-3xl font-semibold text-emerald-300">6</p>
                <p className="mt-3 text-sm text-slate-400">Active projects across web and UI work</p>
              </div>
              <div className="glass-card rounded-[28px] border border-white/10 p-6 shadow-glass">
                <p className="text-3xl font-semibold text-emerald-300">4.9/5</p>
                <p className="mt-3 text-sm text-slate-400">Client satisfaction on recent engagements</p>
              </div>
              <div className="glass-card rounded-[28px] border border-white/10 p-6 shadow-glass">
                <p className="text-3xl font-semibold text-emerald-300">98%</p>
                <p className="mt-3 text-sm text-slate-400">Average response rate for client messages</p>
              </div>
              <div className="glass-card rounded-[28px] border border-white/10 p-6 shadow-glass">
                <p className="text-3xl font-semibold text-emerald-300">92%</p>
                <p className="mt-3 text-sm text-slate-400">Project completion rate for delivered work</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-900/70 p-6 shadow-glass backdrop-blur-2xl sm:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-emerald-500/15 to-transparent blur-3xl" />
            <div className="relative grid gap-6">
              <div className="space-y-4 rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-inner">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Creator spotlight</p>
                    <h2 className="mt-2 text-3xl font-semibold text-white">Aditya — Frontend Developer & AI/ML Student</h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300">Frontend · AI</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {['LaunchPad', 'EduConnect', 'Pulse', 'Portfolio'].map((name) => (
                    <div key={name} className="rounded-3xl bg-slate-900/90 p-4 text-sm text-slate-300 shadow-inner">
                      {name}
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Live talent preview</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">Creator analytics</h3>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300">Verified</span>
                </div>
                <div className="mt-8 grid gap-3">
                  <div className="rounded-3xl bg-slate-900/90 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Activity score</p>
                        <p className="mt-2 text-3xl font-semibold text-white">92</p>
                      </div>
                      <div className="h-10 w-10 rounded-2xl bg-emerald-500/15" />
                    </div>
                  </div>
                  <div className="h-24 rounded-[28px] bg-gradient-to-r from-emerald-500/15 to-slate-900/90 p-4">
                    <div className="flex items-end justify-between h-full">
                      <div>
                        <p className="text-sm text-slate-400">Monthly matches</p>
                        <p className="mt-2 text-2xl font-semibold text-white">1.2k</p>
                      </div>
                      <div className="h-10 w-10 rounded-3xl bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <section className="space-y-8" id="features">
          <div className="flex flex-col gap-4 text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Trusted by ambitious teams</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">The trusted partner for early-stage talent</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featureList.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center" id="creators">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Creative categories</p>
            <h2 className="text-4xl font-semibold text-white">Teen Talent Categories</h2>
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              Discover the spectrum of student skills curated for modern business needs, from development to digital campaigns.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {categories.map((category) => (
                <div key={category} className="glass-card rounded-[28px] border border-white/10 p-5 shadow-glass">
                  <h3 className="text-lg font-semibold text-white">{category}</h3>
                  <p className="mt-2 text-sm text-slate-400">High-impact work delivered with creativity and speed.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card rounded-[40px] border border-white/10 p-8 shadow-glass">
            <div className="grid gap-5 sm:grid-cols-2">
              <StatCounter value="120+" label="Talent profiles" />
              <StatCounter value="460k" label="Hours of work" />
              <StatCounter value="95%" label="Project success" />
              <StatCounter value="4.9/5" label="Client rating" />
            </div>
          </div>
        </section>

        <section className="space-y-8" id="testimonials">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Testimonials</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">What companies say about Funngro</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
          </div>
        </section>

        <section className="glass-card rounded-[40px] border border-white/10 p-10 shadow-glass">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-emerald-300/90">Ready to amplify your team?</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Start hiring student creators and innovators today.</h2>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Hire Talent
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-900/70 px-7 py-4 text-sm font-semibold text-white transition hover:border-emerald-500/30 hover:text-emerald-300"
              >
                Browse features
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default LandingPage;
