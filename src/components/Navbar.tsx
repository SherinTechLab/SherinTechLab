import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Code2,
  LayoutTemplate,
  Megaphone,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  CASE_STUDIES,
  SERVICES,
  type CaseStudy,
  type ServiceCategory,
  type ServiceItem,
} from '../data/agencyData';
import { normalizePathname } from '../data/seoConfig';
import { AppLink, useRouter } from '../lib/router';
import { PremiumButton } from './PremiumButton';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBookAudit: () => void;
  onSelectService: (category: ServiceCategory) => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
}

type DropdownKey = 'services' | 'work' | null;

function DropdownServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-4 w-4 text-[#9A681C] dark:text-[#E9B25E] shrink-0';
  switch (name) {
    case 'layout':
      return <LayoutTemplate className={cls} />;
    case 'bot':
      return <Bot className={cls} />;
    case 'code':
      return <Code2 className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
  }
}

export function Navbar({
  theme,
  onToggleTheme,
  onBookAudit,
  onSelectService,
  onOpenCaseStudy,
}: NavbarProps) {
  const { pathname } = useRouter();
  const currentPath = normalizePathname(pathname);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);

  const closeTimerRef = useRef<number | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 16);

    if (mobileOpen || activeDropdown !== null) {
      setHidden(false);
      return;
    }

    if (latest > previous && latest > 84) {
      setHidden(true);
    } else if (latest < previous || latest <= 48) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  function openMenu(key: DropdownKey) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(key);
  }

  function scheduleClose() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
    }, 130);
  }

  function cancelClose() {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  const showBorder = scrolled || activeDropdown !== null;

  const navLinkClass = (path: string, isDropdownOpen = false) =>
    `inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-full transition-colors duration-200 ${
      isDropdownOpen || currentPath === path
        ? 'text-[#141311] dark:text-[#F8DCA6] bg-[#141311]/[0.05] dark:bg-white/[0.06]'
        : 'text-[#5C5852] dark:text-[#98959F] hover:text-[#141311] dark:hover:text-[#F4F1EA]'
    }`;

  return (
    <>
      <motion.div
        ref={navContainerRef}
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: '-100%', opacity: 0 },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={scheduleClose}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          activeDropdown !== null
            ? 'bg-[#FAF7F2]/98 dark:bg-[#0B0C10]/98 backdrop-blur-2xl'
            : scrolled
              ? 'bg-[#FAF7F2]/88 dark:bg-[#08080A]/88 backdrop-blur-xl'
              : 'bg-[#FAF7F2]/75 dark:bg-[#08080A]/75 backdrop-blur-md'
        } ${
          showBorder
            ? 'border-b border-[#E5DFD3] dark:border-[#1A1B21] shadow-[0_12px_32px_-20px_rgba(20,19,17,0.12)] dark:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]'
            : 'border-b border-transparent'
        }`}
      >
        {/* Top Row (Full-Width Architectural Header) */}
        <header
          aria-label="Primary Navigation"
          className="mx-auto flex h-16 md:h-[72px] w-full max-w-[1180px] items-center justify-between gap-4 lg:gap-8 px-5 sm:px-8 lg:px-10"
        >
          {/* Zone 1: Brand Logo */}
          <AppLink
            to="/"
            onClick={() => setActiveDropdown(null)}
            className="flex items-center whitespace-nowrap shrink-0 group py-1"
            aria-label="Sherin Tech Lab — Home"
          >
            <img
              src="/assets/sherin-logo-light.png"
              alt="Sherin Tech Lab logo"
              width={285}
              height={148}
              decoding="async"
              referrerPolicy="no-referrer"
              className="block dark:hidden h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
            <img
              src="/assets/sherin-logo-dark.png"
              alt="Sherin Tech Lab logo"
              width={285}
              height={148}
              decoding="async"
              referrerPolicy="no-referrer"
              className="hidden dark:block h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </AppLink>

          {/* Zone 2: Clean Single-Line Crawlable Nav Links with Mega-Dropdowns */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Main navigation">
            <AppLink
              to="/services"
              onMouseEnter={() => openMenu('services')}
              onClick={() => setActiveDropdown(null)}
              aria-current={currentPath === '/services' ? 'page' : undefined}
              className={navLinkClass('/services', activeDropdown === 'services')}
            >
              <span>Services</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </AppLink>

            <AppLink
              to="/process"
              onMouseEnter={() => setActiveDropdown(null)}
              onClick={() => setActiveDropdown(null)}
              aria-current={currentPath === '/process' ? 'page' : undefined}
              className={navLinkClass('/process')}
            >
              Process
            </AppLink>

            <AppLink
              to="/work"
              onMouseEnter={() => openMenu('work')}
              onClick={() => setActiveDropdown(null)}
              aria-current={currentPath === '/work' ? 'page' : undefined}
              className={navLinkClass('/work', activeDropdown === 'work')}
            >
              <span>Work</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeDropdown === 'work' ? 'rotate-180' : ''
                }`}
              />
            </AppLink>

            <AppLink
              to="/about"
              onMouseEnter={() => setActiveDropdown(null)}
              onClick={() => setActiveDropdown(null)}
              aria-current={currentPath === '/about' ? 'page' : undefined}
              className={navLinkClass('/about')}
            >
              About
            </AppLink>

            <AppLink
              to="/faq"
              onMouseEnter={() => setActiveDropdown(null)}
              onClick={() => setActiveDropdown(null)}
              aria-current={currentPath === '/faq' ? 'page' : undefined}
              className={navLinkClass('/faq')}
            >
              FAQ
            </AppLink>

            <AppLink
              to="/contact"
              onMouseEnter={() => setActiveDropdown(null)}
              onClick={() => setActiveDropdown(null)}
              aria-current={currentPath === '/contact' ? 'page' : undefined}
              className={navLinkClass('/contact')}
            >
              Contact
            </AppLink>
          </nav>

          {/* Zone 3: Theme Toggle + Editorial Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] text-[#5C5852] dark:text-[#F8DCA6] transition-all duration-200 hover:border-[#9A681C]/45 dark:hover:border-[#E9B25E]/40 hover:text-[#141311] dark:hover:text-white cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <PremiumButton
              variant="underline-fill"
              size="nav"
              onClick={() => {
                setActiveDropdown(null);
                onBookAudit();
              }}
            >
              Book Free Audit
            </PremiumButton>

            <button
              type="button"
              onClick={() => {
                setActiveDropdown(null);
                setMobileOpen(true);
              }}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="grid md:hidden h-10 w-10 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:bg-white dark:hover:bg-white/[0.08] cursor-pointer"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        {/* Smooth Unfolding Architectural Mega-Dropdown (like Antigravity video) */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              key={activeDropdown}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="hidden md:block border-t border-[#E5DFD3]/75 dark:border-[#1A1B21]"
            >
              <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[0.85fr_1.15fr] gap-12 px-5 sm:px-8 lg:px-10 py-8">
                {activeDropdown === 'services' ? (
                  <>
                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] leading-snug">
                          Engineering &amp; growth systems built for scale
                        </h3>
                        <p className="mt-2.5 max-w-[34ch] text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
                          Choose a capability to scope your audit, or view our full 4-pillar
                          engineering stack.
                        </p>
                      </div>
                      <div className="mt-6">
                        <AppLink
                          to="/services"
                          onClick={() => setActiveDropdown(null)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] bg-white dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/40"
                        >
                          <span>See all services</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </AppLink>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5">
                      <p className="mb-1 px-3 text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                        Core Capabilities
                      </p>
                      {SERVICES.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => {
                            setActiveDropdown(null);
                            onSelectService(service.category);
                          }}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#141311]/[0.04] dark:hover:bg-white/[0.05] cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <DropdownServiceIcon name={service.iconName} />
                            <span className="text-sm font-medium text-[#141311] dark:text-[#F4F1EA] group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]">
                              {service.title}
                            </span>
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#7E7970] opacity-0 transition-all group-hover:opacity-100 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]" />
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] leading-snug">
                          Production builds with measurable outcomes
                        </h3>
                        <p className="mt-2.5 max-w-[34ch] text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
                          Inspect recent storefronts, custom dispatch platforms, and guardrailed AI
                          WhatsApp bots.
                        </p>
                      </div>
                      <div className="mt-6">
                        <AppLink
                          to="/work"
                          onClick={() => setActiveDropdown(null)}
                          className="inline-flex items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] bg-white dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/40"
                        >
                          <span>Explore selected work</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </AppLink>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5">
                      <p className="mb-1 px-3 text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                        Recent Case Studies
                      </p>
                      {CASE_STUDIES.map((study) => (
                        <button
                          key={study.id}
                          type="button"
                          onClick={() => {
                            setActiveDropdown(null);
                            onOpenCaseStudy(study);
                          }}
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#141311]/[0.04] dark:hover:bg-white/[0.05] cursor-pointer"
                        >
                          <div>
                            <span className="block text-sm font-medium text-[#141311] dark:text-[#F4F1EA] group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]">
                              {study.client}
                            </span>
                            <span className="block text-xs text-[#7E7970] dark:text-[#98959F]">
                              {study.kind} · {study.metric}
                            </span>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#7E7970] opacity-0 transition-all group-hover:opacity-100 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            className="fixed inset-0 z-[70] bg-[#FAF7F2]/96 dark:bg-[#060608]/95 backdrop-blur-2xl transition-colors"
          >
            <div className="mx-auto flex h-full w-full max-w-[560px] flex-col px-6 pt-7 pb-10">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.12] bg-white/80 dark:bg-white/[0.05] text-[#9A681C] dark:text-[#F8DCA6] cursor-pointer"
                  >
                    {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                  </button>
                  <img
                    src="/assets/sherin-logo-light.png"
                    alt="Sherin Tech Lab logo"
                    width={285}
                    height={148}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="block dark:hidden h-9 w-auto object-contain"
                  />
                  <img
                    src="/assets/sherin-logo-dark.png"
                    alt="Sherin Tech Lab logo"
                    width={285}
                    height={148}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="hidden dark:block h-9 w-auto object-contain"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#141311]/12 dark:border-white/[0.1] bg-white/80 dark:bg-white/[0.04] text-[#141311] dark:text-[#F4F1EA] cursor-pointer"
                >
                  <X className="h-[18px] w-[18px]" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col">
                {[
                  { label: 'Services', to: '/services' },
                  { label: 'Our Process', to: '/process' },
                  { label: 'Our Work', to: '/work' },
                  { label: 'About Us', to: '/about' },
                  { label: 'FAQ', to: '/faq' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.25 }}
                  >
                    <AppLink
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between border-b border-[#E5DFD3] dark:border-[#1A1B21] py-3.5 text-xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-[#5C5852] dark:text-[#98959F]" />
                    </AppLink>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8">
                <PremiumButton
                  variant="solid-glow"
                  size="hero"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookAudit();
                  }}
                >
                  Book Free Audit
                </PremiumButton>
              </div>

              <div className="mt-auto pt-8 text-sm text-[#5C5852] dark:text-[#98959F]">
                <p>Prefer email?</p>
                <a
                  href="mailto:info.sherintechlab@gmail.com"
                  className="mt-1 inline-block text-base font-semibold tracking-[-0.015em] text-[#141311] dark:text-[#F4F1EA] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
                >
                  info.sherintechlab@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
