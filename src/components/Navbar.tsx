import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { APPLE_EASE } from './MotionPrimitives';
import { COMPANY_INFO, DESTINATIONS } from '../data/siteData';

interface NavSubLink {
  label: string;
  to: string;
}

interface NavLink extends NavSubLink {
  children?: NavSubLink[];
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    to: '/about',
    children: [
      { label: 'The Company', to: '/about/company' },
      { label: 'Leadership', to: '/about/leadership' },
      { label: 'Team & Organization', to: '/about/team-organization' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    children: [
      { label: 'Recruitment Services', to: '/services/recruitment' },
      { label: 'Talent Sourcing & Acquisition', to: '/services/talent-sourcing' },
      { label: 'Entry to Training Hub', to: '/services/training-hub' },
    ],
  },
  {
    label: 'Destinations',
    to: '/destinations',
    children: DESTINATIONS.map((dest) => ({
      label: dest.name,
      to: `/destinations/${dest.id}`,
    })),
  },
  { label: 'Industries', to: '/industries' },
  { label: 'Clients', to: '/clients' },
  { label: 'Our Process', to: '/process' },
];

type WindowWithLenis = Window & {
  __lenis?: {
    stop?: () => void;
    start?: () => void;
  };
};

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [onLightSection, setOnLightSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setOpenMobileGroup(null);
    setScrolled(window.scrollY > 48);
    setOnLightSection(false);
  }, [pathname]);

  // Auto-expand active submenu group when opening the mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const activeParent = NAV_LINKS.find(
      (link) =>
        link.children &&
        (pathname === link.to || (link.to !== '/' && pathname.startsWith(`${link.to}/`)))
    );
    if (activeParent) {
      setOpenMobileGroup(activeParent.to);
    }
  }, [mobileOpen, pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      if (y < 48) {
        setOnLightSection(false);
        return;
      }

      const probeY = 64;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('section[data-nav-theme]')
      );
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setOnLightSection(sec.dataset.navTheme === 'light');
          break;
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileOpen(false);
      }
      handleScroll();
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [pathname]);

  // Lock page scroll + Lenis smooth-scroll & listen for Escape when mobile drawer is open
  useEffect(() => {
    const lenis = (window as unknown as WindowWithLenis).__lenis;
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop?.();
    } else {
      document.body.style.overflow = '';
      lenis?.start?.();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      lenis?.start?.();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Force dark header bar while mobile drawer is open so light-section headers never clash
  const useLightBar = !mobileOpen && scrolled && onLightSection;

  const isSubLinkActive = (to: string) => {
    const [targetPath, targetHash = ''] = to.split('#');
    return pathname === targetPath && hash === (targetHash ? `#${targetHash}` : '');
  };

  return (
    <>
      <motion.header
        initial={{ y: -8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: APPLE_EASE }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-colors duration-300 ${
          mobileOpen
            ? 'bg-[#0D0C0C] border-b border-white/10 py-3'
            : !scrolled
              ? 'bg-gradient-to-b from-[#0D0C0C]/80 via-[#0D0C0C]/40 to-transparent py-3.5 sm:py-4'
              : useLightBar
                ? 'nav-glass-light py-2.5 sm:py-3'
                : 'nav-glass-dark py-2.5 sm:py-3'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
          {/* Official Dikshya Overseas Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31E24] rounded-full"
            aria-label="Dikshya Overseas Home"
          >
            <BrandLogo variant={useLightBar ? 'on-light' : 'on-dark'} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.to || (link.to !== '/' && pathname.startsWith(`${link.to}/`));
              if (link.children) {
                const isOpen = openDropdown === link.to;
                return (
                  <div
                    key={link.to}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.to)}
                    onMouseLeave={() => setOpenDropdown(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setOpenDropdown(null);
                    }}
                  >
                    <div className="flex items-center">
                      <Link
                        to={link.to}
                        onClick={() => setOpenDropdown(null)}
                        className={`relative px-2.5 py-1.5 text-[14.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap ${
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
                      </Link>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : link.to)}
                        aria-label={`Toggle ${link.label} submenu`}
                        aria-expanded={isOpen}
                        className="mr-1 cursor-pointer"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''} ${
                            useLightBar ? 'text-[#54514F]' : 'text-white/75'
                          }`}
                        />
                      </button>
                    </div>

                    <div
                      className={`absolute left-0 top-full z-[70] min-w-56 pt-2 transition-all duration-150 ${
                        isOpen
                          ? 'visible translate-y-0 opacity-100'
                          : 'invisible pointer-events-none translate-y-1 opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden rounded-xl border border-[#E5E5E3] bg-white py-2 shadow-xl">
                        {link.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={(e) => {
                              setOpenDropdown(null);
                              e.currentTarget.blur();
                            }}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              isSubLinkActive(child.to)
                                ? 'bg-[#F8F8F7] font-semibold text-[#E31E24]'
                                : 'text-[#2B2A29] hover:bg-[#F8F8F7] hover:text-[#E31E24]'
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-2.5 py-1.5 text-[14.5px] font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap ${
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

          {/* Right CTA & Animated Hamburger Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold tracking-[0.01em] transition-all duration-300 whitespace-nowrap ${
                useLightBar
                  ? 'bg-[#0D0C0C] text-white hover:bg-[#E31E24]'
                  : 'bg-[#E31E24] text-white hover:bg-[#C2181E] shadow-[0_6px_24px_-6px_rgba(227,30,36,0.65)]'
              }`}
            >
              Get in Touch
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className={`inline-flex xl:hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31E24] ${
                mobileOpen
                  ? 'border-white/20 bg-white/10 text-white hover:bg-[#E31E24] hover:border-[#E31E24]'
                  : useLightBar
                    ? 'border-[#0D0C0C]/12 bg-[#0D0C0C]/[0.04] text-[#0D0C0C] hover:bg-[#0D0C0C]/10'
                    : 'border-white/20 bg-[#0D0C0C]/45 text-white backdrop-blur-md hover:bg-white/15'
              }`}
            >
              <span className="relative flex h-4 w-5 flex-col items-center justify-center">
                <span
                  className={`absolute h-[1.75px] w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen ? 'translate-y-0 rotate-45' : '-translate-y-[5.5px] rotate-0'
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                    mobileOpen ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
                  }`}
                />
                <span
                  className={`absolute h-[1.75px] w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[5.5px] rotate-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile & Tablet Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile site navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="fixed inset-0 z-[55] flex h-[100dvh] flex-col bg-[#0D0C0C]/98 backdrop-blur-2xl xl:hidden"
          >
            {/* Dedicated non-scrolling top clearance matching fixed header height */}
            <div className="h-[64px] sm:h-[70px] shrink-0" aria-hidden="true" />

            {/* Scrollable menu body isolated from Lenis background smooth-scroll */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 py-3"
            >
              <nav className="mx-auto max-w-2xl flex flex-col" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    pathname === link.to ||
                    (link.to !== '/' && pathname.startsWith(`${link.to}/`));
                  const isGroupOpen = openMobileGroup === link.to;
                  const isDestinationsGroup = link.to === '/destinations';

                  return (
                    <motion.div
                      key={link.to}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.02 * idx, duration: 0.28, ease: APPLE_EASE }}
                      className="border-b border-white/10 last:border-b-0"
                    >
                      <div className="flex items-center justify-between gap-2 py-1">
                        <Link
                          to={link.to}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-[48px] flex-1 items-center gap-2.5 py-2.5 text-[18px] sm:text-xl font-medium tracking-tight transition-colors ${
                            isActive ? 'text-[#F05A5F]' : 'text-white/92 hover:text-white'
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E31E24]"
                            />
                          )}
                          <span>{link.label}</span>
                        </Link>

                        {link.children && (
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMobileGroup((prev) => (prev === link.to ? null : link.to))
                            }
                            aria-expanded={isGroupOpen}
                            aria-label={`Toggle ${link.label} submenu`}
                            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                              isGroupOpen
                                ? 'border-[#E31E24]/50 bg-[#E31E24]/15 text-[#F05A5F]'
                                : 'border-white/10 bg-white/[0.04] text-white/75 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isGroupOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {link.children && isGroupOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: APPLE_EASE }}
                            className="overflow-hidden"
                          >
                            {isDestinationsGroup ? (
                              <div
                                className="mb-3.5 pt-1 grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5"
                                aria-label={`${link.label} submenu`}
                              >
                                <Link
                                  to={link.to}
                                  onClick={() => setMobileOpen(false)}
                                  className={`col-span-full flex min-h-[40px] items-center justify-between rounded-xl border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                                    pathname === link.to
                                      ? 'border-[#E31E24]/60 bg-[#E31E24]/15 text-[#F05A5F]'
                                      : 'border-white/10 bg-white/[0.04] text-[#D4D2CF] hover:bg-white/[0.08] hover:text-white'
                                  }`}
                                >
                                  <span>All 7 Destinations &amp; Map</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                                {link.children.map((child) => (
                                  <Link
                                    key={child.to}
                                    to={child.to}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex min-h-[42px] items-center rounded-xl border px-3.5 py-2 text-sm transition-colors ${
                                      isSubLinkActive(child.to)
                                        ? 'border-[#E31E24]/60 bg-[#E31E24]/15 font-semibold text-white'
                                        : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/[0.07] hover:text-white'
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            ) : (
                              <div
                                className="ml-2 mb-3.5 border-l border-white/15 pl-3.5 space-y-1"
                                aria-label={`${link.label} submenu`}
                              >
                                {link.children.map((child) => (
                                  <Link
                                    key={child.to}
                                    to={child.to}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex min-h-[42px] items-center rounded-lg px-2.5 py-1.5 text-[15px] transition-colors ${
                                      isSubLinkActive(child.to)
                                        ? 'bg-[#E31E24]/15 font-semibold text-[#F05A5F]'
                                        : 'text-white/72 hover:bg-white/[0.05] hover:text-white'
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Pinned Safe-Area Drawer Footer */}
            <div className="shrink-0 border-t border-white/10 bg-[#121111]/95 px-5 sm:px-8 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="mx-auto max-w-2xl space-y-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(227,30,36,0.65)] transition-colors hover:bg-[#C2181E]"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
