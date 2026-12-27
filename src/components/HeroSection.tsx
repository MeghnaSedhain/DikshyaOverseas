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

  // Signature Animation #1: Smooth scroll-scrubbed depth exit
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.68], [1, 0]);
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
  const line2Words = COMPANY_INFO.heroHeadlineLine2.split(' ');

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
            src="/videos/hero.mp4"
            poster="/images/hero-skyline.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            aria-label="Dikshya Overseas cinematic brand video"
            className="h-full w-full object-cover object-center [filter:contrast(1.07)_saturate(1.12)_brightness(1.02)] [transform:translateZ(0)] [backface-visibility:hidden]"
          />
        )}

        {/* Anamorphic cinema vignette — keeps the center unobstructed and crystal sharp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(9,9,9,0.52)_100%)]"
        />
        {/* Grounded lower-third scrim strictly for razor-sharp editorial typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0909]/88 via-[#0A0909]/28 via-45% to-[#0A0909]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0909]/48 via-transparent to-transparent"
        />
      </motion.div>

      {/* Bottom-Anchored Cinema Editorial Copy (lets upper 60% of the film breathe) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-36 pb-10 sm:pb-12 will-change-transform"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {/* Left: Sculptural Display Headline */}
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(2.5rem,6.2vw,5.25rem)] font-semibold leading-[0.99] tracking-[-0.04em] text-white [text-shadow:0_6px_32px_rgba(9,9,9,0.45)]">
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
                      transition={{ duration: 0.88, delay: 0.16 + idx * 0.08, ease: APPLE_EASE }}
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
                        word === 'GLOBAL' || word === 'CONNECTION.'
                          ? 'text-[#EFEFED]'
                          : 'text-white'
                      }`}
                      initial={{ y: '108%', opacity: 0.01 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{ duration: 0.88, delay: 0.34 + idx * 0.08, ease: APPLE_EASE }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.68, ease: APPLE_EASE }}
              className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] font-normal leading-[1.6] text-white/82 [text-shadow:0_2px_16px_rgba(9,9,9,0.55)]"
            >
              Connecting skilled professionals with trusted international opportunities across the GCC and Malaysia.
            </motion.p>
          </div>

          {/* Right: Crisp Dual Luxury CTAs aligned on baseline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.82, ease: APPLE_EASE }}
            className="flex flex-wrap items-center gap-3 shrink-0 lg:pb-1"
          >
            <button
              type="button"
              onClick={() => navigate('/destinations')}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[13.5px] font-semibold text-[#0D0C0C] transition-all duration-300 hover:bg-[#F3F2F1] hover:shadow-[0_12px_36px_-8px_rgba(255,255,255,0.4)] cursor-pointer"
            >
              Explore Opportunities
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/[0.08] px-6 py-3.5 text-[13.5px] font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-white/60 hover:bg-white/[0.16] cursor-pointer"
            >
              Partner With Us
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Film Transport Bar with Whisper-Thin Live Video Progress Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.7 }}
        className="relative z-10 w-full"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          {/* Thin hairline track with live video playback progress */}
          <div className="relative h-[1px] w-full bg-white/15 overflow-hidden">
            {!reducedMotion && (
              <div
                className="h-full bg-gradient-to-r from-[#E31E24] via-[#FF8A8E] to-white transition-[width] duration-200 ease-linear"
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
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white/90 backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/15 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white/90 backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/15 cursor-pointer"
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
