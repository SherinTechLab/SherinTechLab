import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesBento } from './components/ServicesBento';
import { ProcessSection } from './components/ProcessSection';
import { WorkAndCommitments } from './components/WorkAndCommitments';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DiscoveryModal } from './components/DiscoveryModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PageHead } from './components/PageHead';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  NotFoundPage,
  ProcessPage,
  ServicesPage,
  WorkPage,
} from './components/DedicatedPages';
import type { CaseStudy, ServiceCategory } from './data/agencyData';
import { normalizePathname } from './data/seoConfig';
import { RouterProvider, useRouter } from './lib/router';

type ThemeMode = 'light' | 'dark';

function AppShell() {
  const { pathname } = useRouter();
  const normalizedPath = normalizePathname(pathname);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('stl-theme');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    }
    return 'light';
  });

  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceCategory | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('stl-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  function openBookingModal(service?: ServiceCategory) {
    setSelectedService(service ?? null);
    setDiscoveryOpen(true);
  }

  function renderMainContent() {
    switch (normalizedPath) {
      case '/':
        return (
          <>
            <Hero onBookDiscovery={() => openBookingModal()} />
            <ServicesBento onSelectService={(category) => openBookingModal(category)} />
            <ProcessSection onBookAudit={() => openBookingModal()} />
            <WorkAndCommitments onOpenCaseStudy={(study) => setActiveCaseStudy(study)} />
            <FaqSection />
            <ContactSection />
          </>
        );
      case '/services':
        return (
          <ServicesPage
            onSelectService={(category) => openBookingModal(category)}
            onBookAudit={() => openBookingModal()}
          />
        );
      case '/process':
        return <ProcessPage onBookAudit={() => openBookingModal()} />;
      case '/work':
        return (
          <WorkPage
            onOpenCaseStudy={(study) => setActiveCaseStudy(study)}
            onBookAudit={() => openBookingModal()}
          />
        );
      case '/about':
        return <AboutPage onBookAudit={() => openBookingModal()} />;
      case '/faq':
        return <FaqPage onBookAudit={() => openBookingModal()} />;
      case '/contact':
        return <ContactPage onBookAudit={() => openBookingModal()} />;
      default:
        return <NotFoundPage onBookAudit={() => openBookingModal()} />;
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <PageHead pathname={normalizedPath} />
      <div className="min-h-screen bg-[#FAF7F2] text-[#141311] dark:bg-[#08080A] dark:text-[#F4F1EA] transition-colors duration-300">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#141311] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FAF7F2]"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onBookAudit={() => openBookingModal()}
          onSelectService={(category) => openBookingModal(category)}
          onOpenCaseStudy={(study) => setActiveCaseStudy(study)}
        />

        <main id="main-content">{renderMainContent()}</main>

        <Footer onBookAudit={() => openBookingModal()} />

        <DiscoveryModal
          isOpen={discoveryOpen}
          initialService={selectedService}
          onClose={() => setDiscoveryOpen(false)}
        />

        <CaseStudyModal
          study={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onBookSimilar={(service) => openBookingModal(service)}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
