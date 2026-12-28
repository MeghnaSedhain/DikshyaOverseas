import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { APPLE_EASE } from './MotionPrimitives';
import { DESTINATIONS } from '../data/siteData';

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

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);

      if (y < 48) {
        setOnLightSection(false);
        return;
      }

      const probeY = 64;
      const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-nav-theme]'));
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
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
            <nav className="flex flex-col gap-0.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => {
                const isGroupOpen = openMobileGroup === link.to;
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: 0.025 * idx, duration: 0.35, ease: APPLE_EASE }}
                    className="border-b border-white/10"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={link.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 py-3.5 text-xl font-medium tracking-tight transition-colors ${
                          pathname === link.to || (link.to !== '/' && pathname.startsWith(`${link.to}/`))
                            ? 'text-[#E31E24]'
                            : 'text-white/90 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </Link>
                      {link.children && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileGroup((prev) => (prev === link.to ? null : link.to))
                          }
                          aria-expanded={isGroupOpen}
                          aria-label={`Toggle ${link.label} submenu`}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              isGroupOpen ? 'rotate-180 text-[#E31E24]' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {link.children && isGroupOpen && (
                      <div
                        className="ml-3 mb-2 border-l border-white/15 pl-4 space-y-0.5"
                        aria-label={`${link.label} submenu`}
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            onClick={() => setMobileOpen(false)}
                            className={`block py-2 text-base transition-colors ${
                              isSubLinkActive(child.to)
                                ? 'font-semibold text-[#E31E24]'
                                : 'text-white/70 hover:text-white'
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E31E24] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E]"
              >
                Get in Touch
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
