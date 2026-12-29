import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ExternalLink,
  ArrowRight,
  X,
  Shuffle,
  Search,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { Project, ProjectCategory, WebsiteRegion } from '../types';
import {
  FEATURED_PROJECTS,
  ALL_LIVE_WEBSITES,
  shuffleItems,
} from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'Frontend',
  'Backend',
  'Systems',
];

const REGION_FILTERS: Array<'All' | WebsiteRegion> = [
  'All',
  'Flagship & Booking',
  'UK Coach Network',
  'AU Bus Hire & Travel',
  'AU Regional Network',
  'Singapore (TINL)',
  'Myanmar (SSS & DataLink)',
  'Thailand (Phuket)',
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [shuffleSeed, setShuffleSeed] = useState<number>(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Full 139-domain live directory state
  const INITIAL_VISIBLE = 16;
  const LOAD_MORE_STEP = 16;
  const [regionFilter, setRegionFilter] = useState<'All' | WebsiteRegion>('All');
  const [directorySearch, setDirectorySearch] = useState<string>('');
  const [directorySeed, setDirectorySeed] = useState<number>(1);
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // Close modal with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Randomized featured projects list respecting active category filter
  const shuffledFeatured = useMemo(() => {
    const filtered =
      activeFilter === 'All'
        ? FEATURED_PROJECTS
        : FEATURED_PROJECTS.filter((p) => p.category === activeFilter);
    // Keep shuffleSeed in dependency so clicking Shuffle or changing filter re-randomizes
    void shuffleSeed;
    return shuffleItems(filtered);
  }, [activeFilter, shuffleSeed]);

  // Randomized complete live website directory respecting region, category, and search
  const filteredWebsites = useMemo(() => {
    const q = directorySearch.trim().toLowerCase();
    const list = ALL_LIVE_WEBSITES.filter((site) => {
      const matchesRegion = regionFilter === 'All' || site.region === regionFilter;
      const matchesCategory = activeFilter === 'All' || site.category === activeFilter;
      const matchesQuery =
        !q ||
        site.name.toLowerCase().includes(q) ||
        site.domain.toLowerCase().includes(q) ||
        site.subGroup.toLowerCase().includes(q) ||
        site.region.toLowerCase().includes(q);
      return matchesRegion && matchesCategory && matchesQuery;
    });
    void directorySeed;
    return shuffleItems(list);
  }, [regionFilter, activeFilter, directorySearch, directorySeed]);

  // Reset visible count back to 16 whenever filters, search, or shuffle change
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [regionFilter, activeFilter, directorySearch, directorySeed]);

  const displayedWebsites = useMemo(
    () => filteredWebsites.slice(0, visibleCount),
    [filteredWebsites, visibleCount]
  );

  const hasMoreWebsites = visibleCount < filteredWebsites.length;

  // Automatically expand the list as the user scrolls to the sentinel
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasMoreWebsites) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + LOAD_MORE_STEP, filteredWebsites.length)
          );
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMoreWebsites, filteredWebsites.length]);

  const handleShuffleAll = () => {
    setShuffleSeed((s) => s + 1);
    setDirectorySeed((s) => s + 1);
  };

  return (
    <section
      id="projects"
      className="py-20 bg-[var(--bg-primary)] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#006341] dark:text-[#00b377]">
              Selected Engineering Works
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              Recent Engineering Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Shuffled showcase across full-stack Headless CMS &amp; REST API builds, frontend web platforms, backend directories, and multi-domain cloud infrastructure.
            </p>
          </div>

          <button
            onClick={handleShuffleAll}
            className="self-start lg:self-auto px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121927] text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Shuffle size={15} />
            Shuffle Showcase
          </button>
        </div>

        {/* Category Filter Segmented Control */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? FEATURED_PROJECTS.length
                : FEATURED_PROJECTS.filter((p) => p.category === category).length;
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveFilter(category);
                  setShuffleSeed((s) => s + 1);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#006341] text-white'
                    : 'bg-white dark:bg-[#121927] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#006341]/50 dark:hover:border-[#00b377]/50'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-white/80' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Varied Bento Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {shuffledFeatured.map((project, index) => {
              // Give a randomized editorial bento feel on desktop when showing all
              const isWide =
                activeFilter === 'All' && (index === 0 || index === 5);

              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  key={`${project.id}-${shuffleSeed}`}
                  className={`group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121927] overflow-hidden flex flex-col hover:border-[#006341]/50 dark:hover:border-[#00b377]/50 transition-colors ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* Visual Preview */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className={`w-full overflow-hidden border-b border-slate-200 dark:border-slate-800 cursor-pointer ${
                      isWide ? 'aspect-[21/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <ProjectPreview project={project} />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#006341] dark:text-[#00b377]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.region}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2 leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed flex-grow">
                      {project.description}
                    </p>

                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                      {project.tags.join(' · ')}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#006341] dark:text-[#00b377] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Case Details
                        <ArrowRight size={14} />
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                      >
                        Visit Site
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Complete Live Production Websites Directory (All 139 Domains) */}
        <div className="mt-20 pt-14 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#006341] dark:text-[#00b377]">
                <Globe size={16} />
                <span>Complete Live Website Archive</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                All {ALL_LIVE_WEBSITES.length} Production Websites
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Every live domain managed, built, or maintained across The Coach Company UK/AU/NZ, TINL Singapore, Super Seven Stars, and DataLink Myanmar—displayed in shuffled order.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-grow sm:w-64">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={directorySearch}
                  onChange={(e) => setDirectorySearch(e.target.value)}
                  placeholder="Search domain or city..."
                  className="w-full pl-9 pr-8 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121927] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40"
                />
                {directorySearch && (
                  <button
                    onClick={() => setDirectorySearch('')}
                    aria-label="Clear domain search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                onClick={() => setDirectorySeed((s) => s + 1)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121927] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Shuffle size={14} />
                Shuffle
              </button>
            </div>
          </div>

          {/* Region Filter Row */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {REGION_FILTERS.map((region) => {
              const isSelected = regionFilter === region;
              const regionCount = ALL_LIVE_WEBSITES.filter(
                (site) =>
                  (region === 'All' || site.region === region) &&
                  (activeFilter === 'All' || site.category === activeFilter)
              ).length;

              return (
                <button
                  key={region}
                  onClick={() => setRegionFilter(region)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 dark:bg-[#121927] text-slate-700 dark:text-slate-300 border border-transparent dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <span>{region}</span>
                  <span className="font-mono tabular-nums opacity-70">{regionCount}</span>
                </button>
              );
            })}
          </div>

          {/* Results summary */}
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 tabular-nums">
            Showing {displayedWebsites.length} of {filteredWebsites.length} live website{filteredWebsites.length === 1 ? '' : 's'}
            {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
            {regionFilter !== 'All' ? ` · ${regionFilter}` : ''}
          </p>

          {/* Compact Scannable Domain Grid */}
          {displayedWebsites.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {displayedWebsites.map((site) => (
                  <a
                    key={`${site.url}-${directorySeed}`}
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121927] px-4 py-3.5 hover:border-[#006341] dark:hover:border-[#00b377] transition-colors flex flex-col justify-between gap-2 min-w-0"
                  >
                    <div className="flex items-start justify-between gap-2 min-w-0">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#006341] dark:group-hover:text-[#00b377] transition-colors truncate">
                        {site.name}
                      </span>
                      <ExternalLink
                        size={13}
                        className="text-slate-400 group-hover:text-[#006341] dark:group-hover:text-[#00b377] shrink-0 mt-0.5"
                      />
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                      {site.domain}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {site.subGroup} · {site.category}
                    </div>
                  </a>
                ))}
              </div>

              {/* Scroll sentinel for automatic expansion */}
              {hasMoreWebsites && (
                <div ref={loadMoreRef} className="mt-8 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) =>
                        Math.min(prev + LOAD_MORE_STEP, filteredWebsites.length)
                      )
                    }
                    className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121927] text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#006341] dark:hover:border-[#00b377] transition-colors cursor-pointer tabular-nums"
                  >
                    Show {Math.min(LOAD_MORE_STEP, filteredWebsites.length - displayedWebsites.length)} more ({filteredWebsites.length - displayedWebsites.length} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-12 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No websites match the current filters.
              </p>
              <button
                onClick={() => {
                  setRegionFilter('All');
                  setActiveFilter('All');
                  setDirectorySearch('');
                }}
                className="mt-3 text-sm font-semibold text-[#006341] dark:text-[#00b377] hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0e141f] overflow-hidden max-h-[88vh] flex flex-col z-10 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-lg bg-black/50 text-white hover:bg-black/75 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>

              <div className="overflow-y-auto flex-grow">
                <div className="aspect-[21/9] w-full border-b border-slate-200 dark:border-slate-800">
                  <ProjectPreview project={selectedProject} />
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <p className="text-xs font-medium text-[#006341] dark:text-[#00b377]">
                      {selectedProject.category} · {selectedProject.company} · {selectedProject.region} · {selectedProject.year}
                    </p>
                    <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
                      {selectedProject.title}
                    </h4>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>

                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                      Key Engineering Highlights
                    </h5>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProject.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-[#006341] dark:text-[#00b377] mt-0.5 shrink-0"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Role: <span className="font-semibold text-slate-900 dark:text-white">{selectedProject.role}</span>
                      </div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {selectedProject.tags.join(' · ')}
                      </div>
                    </div>

                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-lg bg-[#006341] hover:bg-[#007a50] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
                    >
                      Open Live Website
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
