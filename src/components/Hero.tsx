import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { TRUST_PLATFORMS } from '../data/agencyData';
import { AppLink } from '../lib/router';
import { PremiumButton } from './PremiumButton';

interface HeroProps {
  onBookDiscovery: () => void;
}

const HERO_HEADLINES = [
  {
    primary: 'Where Intelligence',
    accent: 'Meets Innovation',
  },
  {
    primary: 'Low-Reach Startups',
    accent: 'Turned Market Leaders',
  },
  {
    primary: 'Websites, AI Bots',
    accent: '& Growth Systems',
  },
  {
    primary: 'Enterprise Tech',
    accent: 'Built to Scale',
  },
];

export function Hero({ onBookDiscovery }: HeroProps) {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HERO_HEADLINES.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const currentHeadline = HERO_HEADLINES[headlineIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-[clamp(104px,11vw,138px)] text-center isolate"
    >
      {/* Atmospheric Hex Lattice & Warm Gold Wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute left-1/2 -top-[240px] h-[740px] w-[min(1180px,150vw)] -translate-x-1/2 blur-[8px] opacity-80 dark:opacity-100"
          style={{
            background:
              'radial-gradient(52% 46% at 50% 34%, rgba(214,155,71,0.14) 0%, rgba(233,178,94,0.05) 42%, transparent 72%)',
          }}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -inset-x-[10%] -top-[10%] h-[110%] w-[120%] opacity-40 dark:opacity-45 text-[#141311]/[0.07] dark:text-[#F4F1EA]/[0.15]"
          style={{
            maskImage:
              'radial-gradient(120% 78% at 50% 8%, #000 0%, rgba(0,0,0,0.55) 45%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(120% 78% at 50% 8%, #000 0%, rgba(0,0,0,0.55) 45%, transparent 78%)',
          }}
        >
          <defs>
            <pattern id="hero-hex-lattice" width="90" height="103.923" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M30 0 15 25.98 -15 25.98 -30 0 -15 -25.98 15 -25.98Z" />
                <path
                  d="M30 0 15 25.98 -15 25.98 -30 0 -15 -25.98 15 -25.98Z"
                  transform="translate(45 51.961)"
                />
                <path
                  d="M30 0 15 25.98 -15 25.98 -30 0 -15 -25.98 15 -25.98Z"
                  transform="translate(45 -51.961)"
                />
                <path
                  d="M30 0 15 25.98 -15 25.98 -30 0 -15 -25.98 15 -25.98Z"
                  transform="translate(45 155.884)"
                />
                <path
                  d="M30 0 15 25.98 -15 25.98 -30 0 -15 -25.98 15 -25.98Z"
                  transform="translate(90 0)"
                />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-hex-lattice)" />
        </svg>
      </div>

      {/* Hero Core Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-[0.82rem] font-medium tracking-[0.06em] text-[#7E7970] dark:text-[#98959F]"
        >
          Sherin Tech Lab · Your Fractional Tech &amp; Growth Department
        </motion.p>

        {/* Cross-Morphing Company Headline inside a single semantic H1 */}
        <h1 className="relative mx-auto mt-5 flex min-h-[clamp(132px,16vw,196px)] w-full items-center justify-center">
          <AnimatePresence initial={false}>
            <motion.span
              key={headlineIndex}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, filter: 'blur(8px)' }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 mx-auto max-w-[20ch] text-[clamp(2.55rem,7.2vw,5.4rem)] font-medium tracking-[-0.042em] leading-[0.98] [text-wrap:balance]"
            >
              <span className="block text-[#141311] dark:bg-gradient-to-b dark:from-white dark:via-[#F4F1EA] dark:to-[#8B8793] dark:bg-clip-text dark:text-transparent">
                {currentHeadline.primary}
              </span>
              <span className="mt-1 block font-serif italic font-normal tracking-[-0.015em] text-[#9A681C] dark:bg-gradient-to-b dark:from-[#FFF6E4] dark:via-[#F8DCA6] dark:to-[#C58E3E] dark:bg-clip-text dark:text-transparent pb-1.5">
                {currentHeadline.accent}
              </span>
            </motion.span>
          </AnimatePresence>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-[54ch] text-[clamp(1rem,1.5vw,1.15rem)] leading-[1.68] text-[#5C5852] dark:text-[#98959F] [text-wrap:pretty]"
        >
          We build high-converting websites, AI bots, and ad systems that turn low-reach startups
          into market leaders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
        >
          <PremiumButton variant="solid-glow" size="hero" onClick={onBookDiscovery}>
            Book a Discovery Call
          </PremiumButton>

          <AppLink
            to="/work"
            className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.1] bg-white/75 dark:bg-[#101116]/75 px-6 text-[0.93rem] font-medium text-[#141311] dark:text-[#F4F1EA] whitespace-nowrap shrink-0 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/35 hover:bg-white dark:hover:bg-[#14151B] group"
          >
            <span>See Our Work</span>
            <ArrowRight className="h-4 w-4 text-[#5C5852] dark:text-[#98959F] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]" />
          </AppLink>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 text-[0.82rem] text-[#7E7970] dark:text-[#6E6B76]"
        >
          A 30-minute technical call and fixed-scope quote. No bloated retainers.
        </motion.p>
      </div>

      {/* Compact Luminous Wave Divider */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
        className="relative z-[1] -mb-px mt-4 sm:mt-6 h-[clamp(64px,8vw,108px)]"
      >
        <svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMid slice" fill="none" className="h-full w-full block">
          <defs>
            <linearGradient id="hero-wave-amber" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#9A681C" stopOpacity="0" />
              <stop offset="0.24" stopColor="#9A681C" stopOpacity="0.45" />
              <stop offset="0.52" stopColor="#D69B47" stopOpacity="0.85" />
              <stop offset="0.78" stopColor="#9A681C" stopOpacity="0.4" />
              <stop offset="1" stopColor="#9A681C" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-wave-violet" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#8B7BFF" stopOpacity="0" />
              <stop offset="0.42" stopColor="#8B7BFF" stopOpacity="0.2" />
              <stop offset="0.66" stopColor="#9A681C" stopOpacity="0.25" />
              <stop offset="1" stopColor="#8B7BFF" stopOpacity="0" />
            </linearGradient>
            <filter id="wave-soft" x="-20%" y="-120%" width="140%" height="340%">
              <feGaussianBlur stdDeviation="2.5" />
            </filter>
          </defs>

          <g filter="url(#wave-soft)">
            <path
              d="M-120 90C168 42 366 130 630 92s400-74 690-22"
              stroke="url(#hero-wave-amber)"
              strokeWidth="1.4"
              opacity="0.72"
            />
            <path
              d="M-120 116C176 68 360 156 626 118s404-70 692-18"
              stroke="url(#hero-wave-amber)"
              strokeWidth="1.2"
              opacity="0.58"
            />
            <path
              d="M-120 142C160 88 372 178 632 138s396-84 688-28"
              stroke="url(#hero-wave-amber)"
              strokeWidth="1.8"
              opacity="0.88"
            />
            <path
              d="M-120 68C176 24 356 108 620 74s412-64 700-14"
              stroke="url(#hero-wave-violet)"
              strokeWidth="1.1"
              opacity="0.42"
            />
          </g>
        </svg>
        <div
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[40%] bg-gradient-to-b from-transparent to-[#FAF7F2] dark:to-[#08080A]"
        />
      </motion.div>

      {/* Trust Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        aria-label="Platforms and technologies we build on"
        className="relative z-10 border-y border-[#E5DFD3] dark:border-[#1A1B21] bg-[#F3EFE7]/55 dark:bg-[#101116]/45 py-6 overflow-hidden transition-colors duration-300"
      >
        <p className="mb-4 text-center text-xs font-medium tracking-[0.06em] text-[#7E7970] dark:text-[#6E6B76]">
          Enterprise stack we ship on
        </p>
        <div
          className="marquee-wrapper flex overflow-hidden"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)',
          }}
        >
          <div className="animate-marquee flex flex-none items-center">
            {[...TRUST_PLATFORMS, ...TRUST_PLATFORMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="flex items-center gap-7 sm:gap-12 px-4 sm:px-6 text-[0.98rem] sm:text-[1.1rem] font-semibold tracking-[-0.02em] text-[#7E7970] dark:text-[#7A7780] whitespace-nowrap transition-colors duration-200 hover:text-[#141311] dark:hover:text-[#F4F1EA]"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#9A681C]/50 dark:text-[#E9B25E]/45 text-xs">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
