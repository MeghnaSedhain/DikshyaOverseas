import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, X } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/siteData';
import { WordReveal, SectionFade, APPLE_EASE } from './MotionPrimitives';

export default function NewsSection() {
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const featured = NEWS_ARTICLES[0];
  const secondary = NEWS_ARTICLES.slice(1);

  return (
    <section
      id="news"
      data-nav-theme="light"
      className="relative bg-[#F6F6F5] text-[#0D0C0C] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <SectionFade>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E31E24]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                News & Media
              </span>
            </div>
          </SectionFade>
          <WordReveal
            text="Stories, Insights & Global Updates."
            as="h2"
            className="font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]"
          />
        </div>

        {/* Editorial Layout: Featured Article + Side Articles */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Featured Story */}
          <SectionFade className="lg:col-span-7">
            <article
              onClick={() => setActiveArticle(featured)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DFDFDC] bg-white cursor-pointer transition-shadow duration-500 hover:shadow-[0_28px_70px_-28px_rgba(13,12,12,0.22)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-[#0D0C0C]/85 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                    Featured · {featured.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#736F6C] mb-3">
                    <Calendar className="h-3.5 w-3.5 text-[#E31E24]" />
                    <span>{featured.date}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[1.7] text-[#54514F]">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors">
                  Read Article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          </SectionFade>

          {/* Secondary Stories */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {secondary.map((article, idx) => (
              <SectionFade key={article.id} delay={0.1 * (idx + 1)} className="flex-1">
                <article
                  onClick={() => setActiveArticle(article)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DFDFDC] bg-white cursor-pointer transition-shadow duration-500 hover:shadow-[0_24px_60px_-24px_rgba(13,12,12,0.18)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] mb-2">
                        <span className="text-[#E31E24]">{article.category}</span>
                        <span className="text-[#7E7A77] font-medium">{article.date}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#54514F]">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D0C0C] group-hover:text-[#E31E24]">
                      Read More
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </article>
              </SectionFade>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveArticle(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="absolute right-4 top-4 rounded-full bg-[#0D0C0C]/80 p-2 text-white hover:bg-[#E31E24] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24]">
                  {activeArticle.category} · {activeArticle.date}
                </p>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#0D0C0C] mt-2 mb-5 leading-tight">
                  {activeArticle.title}
                </h4>
                <div className="space-y-4 text-[15px] leading-[1.78] text-[#454341]">
                  {activeArticle.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
