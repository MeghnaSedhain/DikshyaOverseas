import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Calendar, X } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/siteData';
import { WordReveal, SectionFade, APPLE_EASE } from './MotionPrimitives';

interface LenisLike {
  stop: () => void;
  start: () => void;
}

export default function NewsSection({ showHeader = true }: { showHeader?: boolean }) {
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const featured = NEWS_ARTICLES[0];
  const secondary = NEWS_ARTICLES.slice(1);

  // Stop Lenis smooth scroll & lock background scrolling while reading full article
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (activeArticle) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    if (activeArticle) window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      lenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle]);

  return (
    <section
      id="news"
      data-nav-theme="light"
      className={`relative bg-[#F6F6F5] text-[#0D0C0C] ${
        showHeader ? 'py-24 sm:py-32' : 'py-14 sm:py-20'
      } overflow-hidden`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {showHeader && (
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
        )}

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

      {/* Full-Length Article Reader Modal (native smooth scrolling, Lenis paused) */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setActiveArticle(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.32, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              {/* Sticky Top Close Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E5E3] bg-white/95 px-6 py-3.5 backdrop-blur-md">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24] truncate pr-4">
                  {activeArticle.category} · {activeArticle.date}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ECECEB] text-[#0D0C0C] transition-colors hover:bg-[#E31E24] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Full Blog Content */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain"
              >
                <div className="relative h-56 sm:h-68 w-full overflow-hidden">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-10">
                  <h4 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#0D0C0C] leading-tight">
                    {activeArticle.title}
                  </h4>

                  {activeArticle.sections && activeArticle.sections.length > 0 ? (
                    <div className="mt-7 space-y-8 text-[15.5px] leading-[1.78] text-[#454341]">
                      {activeArticle.sections.map((sec, idx) => (
                        <div key={idx} className="space-y-4">
                          {sec.heading && (
                            <h5 className="font-display text-lg sm:text-xl font-bold text-[#0D0C0C] pt-1">
                              {sec.heading}
                            </h5>
                          )}
                          {sec.paragraphs?.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                          {sec.bullets && sec.bullets.length > 0 && (
                            <ul className="space-y-2 rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] p-5 text-[14.5px] text-[#2B2A29]">
                              {sec.bullets.map((item, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E31E24]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-6 space-y-4 text-[15.5px] leading-[1.78] text-[#454341]">
                      {activeArticle.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}

                  <div className="mt-10 border-t border-[#E5E5E3] pt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(null)}
                      className="rounded-full bg-[#0D0C0C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E31E24] cursor-pointer"
                    >
                      Close Article
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
