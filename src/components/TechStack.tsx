import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Terminal, Layout, Database, Server, Settings, CheckCircle2 } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'SEO & Core', 'Frontend', 'Backend', 'DevOps & Cloud'];

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'SEO & Core':
        return <Terminal size={16} className="text-amber-500" />;
      case 'Frontend':
        return <Layout size={16} className="text-[#008f5d]" />;
      case 'Backend':
        return <Server size={16} className="text-[#a6192e]" />;
      case 'DevOps & Cloud':
        return <Database size={16} className="text-blue-500" />;
      default:
        return <Settings size={16} className="text-slate-500" />;
    }
  };

  return (
    <section
      id="techstack"
      className="py-24 bg-[var(--bg-primary)] relative overflow-hidden brand-grid border-t border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#006341]/2 dark:bg-[#008f5d]/3 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#006341] dark:text-[#008f5d] uppercase">
            Specialized Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3">
            Dynamic Technologies Showcase
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-[#006341] to-[#a6192e] mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base mt-4">
            An overview of the web engineering tools, programming languages, CMS platforms, and technical SEO stacks I actively use to build, optimize, and maintain production websites.
          </p>
        </div>

        {/* Categories Tab navigation */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 max-w-3xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer border whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'text-white border-transparent bg-slate-900 dark:bg-slate-50 dark:text-slate-900 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-[#111827]/50 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {category !== 'All' && getCategoryIcon(category)}
              {category}
            </button>
          ))}
        </div>

        {/* Bento/Grid style cards with layout animations */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                key={skill.name}
                className="group rounded-2xl border border-slate-200/60 dark:border-slate-800/50 bg-white dark:bg-[#111827] p-5 hover:border-[#006341]/30 dark:hover:border-[#008f5d]/30 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Header Card row */}
                  <div className="flex items-center justify-between mb-4 gap-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/60 flex items-center justify-center font-mono font-bold text-xs text-slate-800 dark:text-white group-hover:scale-105 group-hover:bg-[#006341]/5 group-hover:text-[#006341] dark:group-hover:text-[#008f5d] transition-all shrink-0">
                      {skill.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 truncate">
                      {skill.category}
                    </span>
                  </div>

                  {/* Title & description */}
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span>{skill.name}</span>
                    <CheckCircle2
                      size={13}
                      className="text-[#006341] dark:text-[#008f5d] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                    />
                  </h3>

                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-2.5 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Level visualization bar */}
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500 dark:text-slate-400 font-mono tracking-wider tabular-nums">
                    <span>CAPABILITY</span>
                    <span className="text-[#006341] dark:text-[#008f5d]">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-[#006341] to-[#008f5d] rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom highlight banner */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50/50 dark:bg-slate-900/20 border border-slate-200/60 dark:border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#006341]/10 dark:bg-[#008f5d]/10 text-[#006341] dark:text-[#008f5d] rounded-xl shrink-0">
              <Shield size={22} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Strict Quality &amp; Architectural Assurance
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl leading-relaxed">
                Beyond shipping websites, I engineer fast, SEO-ready, maintainable platforms using modern frameworks, Headless CMS pipelines, and AI-assisted workflows including Claude and OpenAI Codex.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[#006341] dark:text-[#008f5d] text-xs font-semibold uppercase tracking-wider bg-white dark:bg-slate-950 px-4 py-2 rounded-xl border border-slate-200/50 dark:border-slate-800/60 shrink-0">
            <Sparkles size={13} />
            <span>Always Learning</span>
          </div>
        </div>
      </div>
    </section>
  );
}
