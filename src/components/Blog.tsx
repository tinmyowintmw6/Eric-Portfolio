import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data/portfolioData';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredPosts = searchQuery.trim()
    ? BLOG_POSTS.filter((post) => {
        const q = searchQuery.toLowerCase();
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q) ||
          post.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
    : BLOG_POSTS;

  return (
    <section
      id="blog"
      className="py-20 bg-[var(--bg-primary)] border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#006341] dark:text-[#00b377]">
              Technical Notes
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2">
              Engineering Insights
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Practical notes on Headless CMS architecture, multi-domain technical SEO, Core Web Vitals, and AI-assisted development workflows.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-9 pr-8 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121927] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#006341]/40"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear article search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121927] p-6 flex flex-col justify-between cursor-pointer hover:border-[#006341]/50 dark:hover:border-[#00b377]/50 transition-colors"
              >
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{post.category}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{post.date}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#006341] dark:group-hover:text-[#00b377] transition-colors mt-3 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-sm">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {post.tags.slice(0, 2).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#006341] dark:text-[#00b377] shrink-0">
                    Read
                    <ArrowRight size={14} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 py-14 text-center">
            <BookOpen size={24} className="mx-auto text-slate-400 mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No articles match "{searchQuery}".
            </p>
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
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
              aria-label={selectedPost.title}
            >
              <button
                onClick={() => setSelectedPost(null)}
                aria-label="Close article reader"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="overflow-y-auto flex-grow p-6 sm:p-10">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedPost.category} · {selectedPost.date} · {selectedPost.readTime}
                </p>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-2 pr-10">
                  {selectedPost.title}
                </h4>

                <div className="h-px bg-slate-200 dark:bg-slate-800 my-6" />

                <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedPost.content.split('\n\n').map((block, index) => {
                    if (block.startsWith('```')) {
                      const codeLines = block.replace(/```[a-z]*/g, '').trim().split('\n');
                      return (
                        <pre
                          key={index}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-4 font-mono text-xs sm:text-sm overflow-x-auto text-slate-800 dark:text-slate-200"
                        >
                          <code>{codeLines.join('\n')}</code>
                        </pre>
                      );
                    }
                    if (block.startsWith('### ')) {
                      return (
                        <h5 key={index} className="text-lg font-bold text-slate-900 dark:text-white pt-3">
                          {block.replace('### ', '')}
                        </h5>
                      );
                    }
                    if (block === '---') {
                      return <hr key={index} className="border-slate-200 dark:border-slate-800 my-5" />;
                    }
                    return (
                      <p key={index} className="whitespace-pre-line">
                        {block.replace(/\*\*(.*?)\*\*/g, '$1')}
                      </p>
                    );
                  })}
                </div>

                <div className="mt-10 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div className="text-sm">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {selectedPost.author}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400"> · Full Stack Web Developer</span>
                  </div>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
