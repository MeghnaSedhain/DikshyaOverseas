import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { APPLE_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Industries', to: '/industries' },
  { label: 'Services', to: '/services' },
  { label: 'Clients', to: '/clients' },
  { label: 'Our Process', to: '/process' },
  { label: 'News & Media', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [onLightSection, setOnLightSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setScrolled(window.scrollY > 48);
    setOnLightSection(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      if (y < 48) {
        setOnLightSection(false);
        return;
      }

      const probeY = y + 64;
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-nav-theme]'));
      for (const sec of sections) {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        if (probeY >= top && probeY < bottom) {
          setOnLightSection(sec.dataset.navTheme === 'light');
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useLightBar = scrolled && onLightSection;

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: APPLE_EASE }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          !scrolled
            ? 'bg-gradient-to-b from-[#0D0C0C]/75 via-[#0D0C0C]/35 to-transparent py-4'
            : useLightBar
              ? 'nav-glass-light py-3'
              : 'nav-glass-dark py-3'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Official Dikshya Overseas Logo */}
          <Link
            to="/"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31E24] rounded-full"
            aria-label="Dikshya Overseas Home"
          >
            <BrandLogo variant={useLightBar ? 'on-light' : 'on-dark'} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-2.5 py-1.5 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap ${
                    useLightBar
                      ? isActive
                        ? 'text-[#0D0C0C]'
                        : 'text-[#54514F] hover:text-[#0D0C0C]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute left-2.5 right-2.5 -bottom-0.5 h-[1.5px] rounded-full bg-[#E31E24]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold tracking-[0.01em] transition-all duration-300 whitespace-nowrap ${
                useLightBar
                  ? 'bg-[#0D0C0C] text-white hover:bg-[#E31E24]'
                  : 'bg-[#E31E24] text-white hover:bg-[#C2181E] shadow-[0_6px_24px_-6px_rgba(227,30,36,0.65)]'
              }`}
            >
              Get in Touch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex xl:hidden items-center justify-center rounded-full p-2 transition-colors cursor-pointer ${
                useLightBar
                  ? 'text-[#0D0C0C] hover:bg-[#ECECEB]'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[55] bg-[#0D0C0C]/98 backdrop-blur-2xl xl:hidden flex flex-col justify-between px-6 pt-24 pb-10 overflow-y-auto"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: 0.025 * idx, duration: 0.35, ease: APPLE_EASE }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between border-b border-white/10 py-3.5 text-xl font-medium tracking-tight transition-colors ${
                      pathname === link.to ? 'text-[#E31E24]' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E31E24] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E]"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center text-xs text-white/50">
                Tilganga Marg, Airport, Kathmandu, Nepal · +977 1 5921232
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
