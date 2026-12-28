import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { APPLE_EASE } from './MotionPrimitives';
import { scrollToSection } from './SmoothScroll';

export default function HeroSection() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Signature Animation #1: Cinematic scroll-scrubbed depth exit into white About chapter
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
    const video = videoRef.current;
    if (!video) return;

    if (prefersReduced) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => setIsPlaying(false));
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const line1Words = COMPANY_INFO.heroHeadlineLine1.split(' ');
  const line2Words = ['OUR', 'GLOBAL', 'CONNECTION'];

  return (
    <section
      id="home"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0A0909] flex flex-col justify-end"
    >
      {/* Full-Screen Cinematic Film Layer */}
      <motion.div
        style={{ scale: mediaScale, y: mediaY }}
        className="absolute inset-0 will-change-transform"
      >
        {reducedMotion ? (
          <img
            src="/images/hero-skyline.jpg"
            alt="Illuminated modern international skyline at twilight"
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <video
            ref={videoRef}
            src="/videos/hero.mp4?v=2"
            poster="/images/hero-skyline.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Dikshya Overseas cinematic brand video"
            onTimeUpdate={handleTimeUpdate}
            className="h-full w-full object-cover object-center [transform:translateZ(0)] [backface-visibility:hidden]"
          />
        )}

        {/* Minimal edge/lower-third scrim strictly for text legibility — zero filters or grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0909]/82 via-[#0A0909]/18 via-42% to-[#0A0909]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0909]/42 via-transparent to-transparent"
        />
      </motion.div>

      {/* Bottom-Anchored Cinema Editorial Stage */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-36 pb-9 sm:pb-11 will-change-transform"
      >
        <div className="flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
          {/* Left: Sculptural Headline + Supporting Copy + CTAs */}
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(2.55rem,5.9vw,5.15rem)] font-semibold leading-[0.98] tracking-[-0.042em] text-white [text-shadow:0_8px_36px_rgba(0,0,0,0.5)]">
              <span className="block">
                {line1Words.map((word, idx) => (
                  <span
                    key={`l1-${word}-${idx}`}
                    className="inline-block overflow-hidden align-bottom pb-[0.07em] mr-[0.22em] last:mr-0"
                  >
                    <motion.span
                      className="inline-block"
                      initial={{ y: '108%', opacity: 0.01 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.85, delay: 0.14 + idx * 0.08, ease: APPLE_EASE }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
              <span className="block">
                {line2Words.map((word, idx) => (
                  <span
                    key={`l2-${word}-${idx}`}
                    className="inline-block overflow-hidden align-bottom pb-[0.07em] mr-[0.22em] last:mr-0"
                  >
                    <motion.span
                      className={`inline-block ${
                        word === 'GLOBAL' || word === 'CONNECTION'
                          ? 'text-[#EFEFED]'
                          : 'text-white'
                      }`}
                      initial={{ y: '108%', opacity: 0.01 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.85, delay: 0.32 + idx * 0.08, ease: APPLE_EASE }}
                    >
                      {word}
                      {idx === line2Words.length - 1 && (
                        <span className="text-[#E31E24]">.</span>
                      )}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.66, ease: APPLE_EASE }}
              className="mt-5 max-w-lg text-[15px] sm:text-[16.5px] font-normal leading-[1.62] text-white/80 [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]"
            >
              Connecting skilled professionals from Nepal with trusted international employers across the GCC and Malaysia.
            </motion.p>

            {/* Dual Luxury Pill Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.8, ease: APPLE_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => navigate('/destinations')}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[13.5px] font-semibold text-[#0D0C0C] transition-all duration-300 hover:bg-[#F3F2F1] hover:shadow-[0_14px_38px_-10px_rgba(255,255,255,0.42)] cursor-pointer"
              >
                Explore Opportunities
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-[#0D0C0C]/35 px-6 py-3.5 text-[13.5px] font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-[#E31E24] hover:bg-[#E31E24]/18 cursor-pointer"
              >
                Partner With Us
              </button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Film Transport Bar with Whisper-Thin Live Crimson→White Progress Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.65 }}
        className="relative z-10 w-full"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="relative h-[1.5px] w-full bg-white/15 overflow-hidden">
            {!reducedMotion && (
              <div
                className="h-full bg-gradient-to-r from-[#E31E24] via-[#FF6E72] to-white transition-[width] duration-200 ease-linear"
                style={{ width: `${progress}%` }}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-2">
              {!reducedMotion && (
                <>
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white/90 backdrop-blur-md transition-all hover:border-[#E31E24] hover:bg-[#E31E24]/20 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white/90 backdrop-blur-md transition-all hover:border-[#E31E24] hover:bg-[#E31E24]/20 cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </>
              )}
              <span className="ml-2 hidden sm:inline text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
                Kathmandu · Global Workforce
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('#about')}
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75 transition-colors hover:text-white cursor-pointer"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
