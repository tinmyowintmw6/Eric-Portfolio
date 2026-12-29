import { ArrowRight, FileText, Mail, Github, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, ALL_LIVE_WEBSITES, RESUME_URL } from '../data/portfolioData';

interface HeroProps {
  onExploreProjects: () => void;
}

export default function Hero({ onExploreProjects }: HeroProps) {
  const stats = [
    { value: PROFILE.yearsExp, label: 'Years Experience' },
    { value: `${ALL_LIVE_WEBSITES.length}`, label: 'Live Production Sites' },
    { value: '6', label: 'Countries Served (UK · AU · NZ · SG · MM · TH)' },
    { value: 'Full Stack', label: 'Headless CMS · REST API · SEO' },
  ];

  return (
    <section
      id="about"
      className="pt-28 pb-16 lg:pt-36 lg:pb-20 relative overflow-hidden brand-grid bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Clean Editorial Typographic Hero (no logo panel) */}
        <div className="max-w-4xl flex flex-col items-start text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-sm font-medium text-[#006341] dark:text-[#00b377] mb-4"
          >
            Available for Freelance Projects · Open to Full Stack &amp; Frontend Roles
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-[clamp(2.5rem,4.6vw,4.1rem)] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            {PROFILE.fullName}{' '}
            <span className="font-semibold text-[#006341] dark:text-[#00b377]">
              ({PROFILE.nickname})
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200 max-w-2xl"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed"
          >
            {PROFILE.summary}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed"
          >
            {PROFILE.secondarySummary} I am available for freelance engagements and open to full-time Full Stack and Frontend Developer roles.
          </motion.p>

          {/* Primary & Secondary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={onExploreProjects}
              className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[#006341] hover:bg-[#007a50] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              Explore All {ALL_LIVE_WEBSITES.length} Projects
              <ArrowRight size={15} />
            </button>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121927] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <FileText size={15} />
              View Resume PDF
            </a>
          </motion.div>

          {/* Quiet direct links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-400"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#006341] dark:hover:text-[#00b377] transition-colors"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#006341] dark:hover:text-[#00b377] transition-colors"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#006341] dark:hover:text-[#00b377] transition-colors"
            >
              <Mail size={16} />
              <span>{PROFILE.email}</span>
            </a>
          </motion.div>
        </div>

        {/* Full-width 4-column summary metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
