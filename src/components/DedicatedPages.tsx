import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Code2,
  LayoutTemplate,
  Lock,
  Mail,
  Megaphone,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CASE_STUDIES,
  COMMITMENTS,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  TRUST_PLATFORMS,
  type CaseStudy,
  type CommitmentItem,
  type ServiceCategory,
  type ServiceItem,
} from '../data/agencyData';
import {
  PAGE_SEO,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_WHATSAPP_URL,
} from '../data/seoConfig';
import { AppLink } from '../lib/router';
import { Breadcrumbs } from './Breadcrumbs';
import { ContactSection } from './ContactSection';
import { FaqSection } from './FaqSection';
import { PremiumButton } from './PremiumButton';

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#9A681C] dark:text-[#F8DCA6]';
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

function CommitmentIcon({ name }: { name: CommitmentItem['iconName'] }) {
  const cls = 'h-5 w-5 text-[#9A681C] dark:text-[#E9B25E]';
  switch (name) {
    case 'check':
      return <CheckCircle2 className={cls} />;
    case 'lock':
      return <Lock className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

const SERVICE_DETAILS: Record<
  string,
  {
    audience: string;
    deliverables: string[];
    investment: string;
  }
> = {
  websites: {
    audience: 'Early-stage startups, D2C storefronts, and service businesses needing higher conversion.',
    deliverables: [
      'Conversion-focused UI/UX architecture and mobile-first responsive engineering',
      'Clean React, Next.js, or Shopify implementation tuned for sub-two-second load times',
      'Technical SEO foundation, semantic HTML, schema markup, and headless CMS editing',
    ],
    investment: 'Typically ₹6,000 – ₹25,000 (fixed scope)',
  },
  'ai-bots': {
    audience: 'Founders and operations teams answering repetitive sales, booking, or support questions.',
    deliverables: [
      'WhatsApp Business API bots and 24/7 website customer support assistants',
      'Verified knowledge-base RAG retrieval with strict escalation rules to human staff',
      'Direct CRM lead qualification, calendar booking sync, and automated follow-up workflows',
    ],
    investment: 'Typically ₹12,000 – ₹40,000 depending on integrations',
  },
  'custom-software': {
    audience: 'Growing teams outgrowing shared spreadsheets and rigid off-the-shelf SaaS subscriptions.',
    deliverables: [
      'Lightweight custom CRMs, operations dispatch boards, and client portals',
      'Role-based access control, PostgreSQL data modelling, and automated PDF/invoice workflows',
      'Clean REST and GraphQL API integrations with Stripe, Slack, and internal tools',
    ],
    investment: 'Typically ₹12,000 – ₹40,000 depending on integrations',
  },
  'digital-ads': {
    audience: 'Startups ready to turn a strong offer into predictable, measurable inbound pipeline.',
    deliverables: [
      'Google, Meta, and LinkedIn acquisition campaigns structured around buyer intent',
      'Dedicated high-converting landing pages paired with server-side GA4 conversion attribution',
      'Transparent funnel reporting tied directly to qualified leads and booked calls',
    ],
    investment: 'Scoped cleanly after your free funnel & tracking audit',
  },
};

export function ServicesPage({
  onSelectService,
  onBookAudit,
}: {
  onSelectService: (category: ServiceCategory) => void;
  onBookAudit: () => void;
}) {
  const meta = PAGE_SEO['/services'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
            Sherin Tech Lab · Digital Engineering &amp; Growth
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Digital engineering &amp; <span className="serif-accent">growth systems</span> built to scale.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            As your fractional tech and growth department, Sherin Tech Lab designs and ships custom
            websites, AI chatbots, WhatsApp automation, internal business software, and measurable
            advertising systems for early-stage startups and small-to-medium businesses.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <PremiumButton variant="solid-glow" size="hero" onClick={onBookAudit}>
              Book a Free Technical Audit
            </PremiumButton>
            <AppLink
              to="/process"
              className="inline-flex h-[54px] items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.1] bg-white/75 dark:bg-[#101116]/75 px-6 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C]/50 dark:hover:border-[#E9B25E]/35"
            >
              <span>See Our 3-Step Process</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>
        </div>

        <section aria-labelledby="core-capabilities-heading" className="mt-16 sm:mt-20">
          <h2
            id="core-capabilities-heading"
            className="text-[clamp(1.65rem,3.2vw,2.35rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
          >
            Four core engineering &amp; growth capabilities
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((service) => {
              const detail = SERVICE_DETAILS[service.id];
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="bento-card-border flex flex-col justify-between rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#0C0D11]/98 p-7 sm:p-8 shadow-[0_12px_32px_-24px_rgba(20,19,17,0.16)] dark:shadow-none"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#9A681C]/25 dark:border-[#E9B25E]/25 bg-gradient-to-br from-[#E9B25E]/20 to-[#E9B25E]/5">
                        <ServiceIcon name={service.iconName} />
                      </div>
                      <span className="text-xs font-semibold tabular-nums tracking-[0.06em] text-[#7E7970] dark:text-[#6E6B76]">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[1.35rem] font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.66] text-[#5C5852] dark:text-[#98959F]">
                      {service.description}
                    </p>

                    {detail && (
                      <>
                        <p className="mt-4 text-xs font-semibold tracking-[0.03em] text-[#9A681C] dark:text-[#F8DCA6]">
                          Best fit: <span className="font-normal text-[#5C5852] dark:text-[#98959F]">{detail.audience}</span>
                        </p>
                        <ul className="mt-4 space-y-2">
                          {detail.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141311] dark:text-[#F4F1EA]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A681C] dark:text-[#E9B25E]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>

                  <div className="mt-7 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-5">
                    <p className="text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
                      {service.capabilities.join(' · ')}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#141311] dark:text-[#F4F1EA]">
                        {detail?.investment}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.category)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:text-[#141311] dark:hover:text-[#E9B25E] cursor-pointer"
                      >
                        <span>Request fixed quote</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="services-next-steps"
          className="mt-16 rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="services-next-steps"
                className="text-2xl font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]"
              >
                Not sure which system to build first?
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
                Start with a zero-obligation free audit. We inspect your website, customer funnel,
                and manual workflows and recommend the highest-leverage fix first.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppLink
                to="/work"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] px-5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA] hover:border-[#9A681C]/50"
              >
                <span>Inspect Our Work</span>
              </AppLink>
              <AppLink
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141311] dark:bg-[#E9B25E] px-5 text-xs font-semibold text-[#FAF7F2] dark:text-[#1B1305]"
              >
                <span>Contact Our Engineers</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </AppLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ProcessPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/process'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
            How We Deliver · Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            A process built to remove <span className="serif-accent">surprises</span>.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            From your initial technical audit to automated production launch, every engagement runs
            on fixed scope, weekly live staging demos, direct engineer communication, and full
            client ownership.
          </p>
        </div>

        <section aria-labelledby="three-stages-heading" className="mt-14 sm:mt-16">
          <h2 id="three-stages-heading" className="sr-only">
            Three Delivery Stages
          </h2>
          <div className="border-t border-[#E5DFD3] dark:border-[#1A1B21]">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.number}
                className="grid grid-cols-1 gap-5 border-b border-[#E5DFD3] dark:border-[#1A1B21] py-9 md:grid-cols-[96px_1fr_240px] md:items-start md:gap-8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[#9A681C]/35 dark:border-[#E9B25E]/35 bg-white dark:bg-white/[0.03] text-sm font-semibold tabular-nums text-[#9A681C] dark:text-[#F8DCA6]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-[1.4rem] font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[0.98rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
                    {step.summary}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#7E7970] dark:text-[#98959F] md:text-right md:pt-2">
                  {step.meta}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-commitments-heading" className="mt-16">
          <div className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#121318] dark:to-[#0A0B0E] p-7 sm:p-11">
            <h2
              id="process-commitments-heading"
              className="text-[clamp(1.65rem,3vw,2.25rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Backed by our four commitments
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <CommitmentIcon name={item.iconName} />
                  <h3 className="text-[0.98rem] font-semibold text-[#141311] dark:text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="text-[0.89rem] leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-7">
              <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
                Start With Step 01: Free Audit
              </PremiumButton>
              <AppLink
                to="/faq"
                className="text-sm font-medium text-[#5C5852] dark:text-[#98959F] underline decoration-[#9A681C]/40 underline-offset-4 hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                Read pricing &amp; timeline FAQs
              </AppLink>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function WorkPage({
  onOpenCaseStudy,
  onBookAudit,
}: {
  onOpenCaseStudy: (study: CaseStudy) => void;
  onBookAudit: () => void;
}) {
  const meta = PAGE_SEO['/work'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
            Selected Engineering Work · Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Work that had to <span className="serif-accent">hold up</span> in production.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Explore how we approach high-speed headless e-commerce storefronts, custom internal
            operations software, and guardrailed WhatsApp AI automation systems.
          </p>
        </div>

        <section aria-labelledby="case-studies-list-heading" className="mt-14 space-y-6">
          <h2 id="case-studies-list-heading" className="sr-only">
            Featured Engineering Case Studies
          </h2>
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#0C0D11]/98 p-7 sm:p-9 shadow-[0_12px_32px_-24px_rgba(20,19,17,0.16)] dark:shadow-none"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
                    {study.kind}
                  </p>
                  <h3 className="mt-1 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]">
                    {study.client}
                  </h3>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                    {study.metric}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(study)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#9A681C]/35 dark:border-[#E9B25E]/35 px-4 py-2 text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] transition-colors hover:bg-[#E9B25E]/15 cursor-pointer"
                >
                  <span>Full Technical Breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#9A681C] dark:text-[#F8DCA6]">
                    The Bottleneck
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#9A681C] dark:text-[#F8DCA6]">
                    What We Engineered
                  </h4>
                  <p className="mt-2 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                    {study.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-5">
                <p className="text-xs text-[#7E7970] dark:text-[#98959F]">
                  Stack: <span className="font-medium text-[#141311] dark:text-[#F4F1EA]">{study.stack.join(' · ')}</span>
                </p>
                <AppLink
                  to="/services"
                  className="text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] hover:underline"
                >
                  Related service: {study.service} →
                </AppLink>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              Planning a website, AI workflow, or custom system?
            </h2>
            <p className="mt-1 text-sm text-[#5C5852] dark:text-[#98959F]">
              Book a free 30-minute technical discovery call to scope your exact architecture.
            </p>
          </div>
          <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
            Book Discovery Call
          </PremiumButton>
        </div>
      </div>
    </div>
  );
}

export function AboutPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/about'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-[clamp(72px,8vw,116px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[780px]">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
            About Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Your Fractional Tech &amp; <span className="serif-accent">Growth Department</span>.
          </h1>
          <p className="mt-5 max-w-[62ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Sherin Tech Lab is a digital engineering and growth services company built for
            early-stage startups and small-to-medium businesses. Instead of stitching together
            disconnected freelancers for design, coding, AI automation, and paid ads, you get one
            accountable engineering team focused on measurable business leverage.
          </p>
        </div>

        <section
          aria-labelledby="about-who-we-help"
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          <article className="rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-8">
            <h2
              id="about-who-we-help"
              className="text-xl font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Who we help
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
              We partner with founders, early-stage startups, and growing small-to-medium businesses
              that need production-ready web platforms, automated customer workflows, and clear
              acquisition funnels—without the overhead of hiring a full in-house engineering and
              marketing department.
            </p>
          </article>

          <article className="rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7 sm:p-8">
            <h2 className="text-xl font-semibold tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              What problems we solve
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
              Slow websites that lose mobile visitors, missed customer leads after business hours on
              WhatsApp, scattered spreadsheets slowing down daily operations, and paid ad campaigns
              running without reliable conversion attribution.
            </p>
          </article>
        </section>

        <section aria-labelledby="about-commitments" className="mt-14">
          <div className="rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#121318] dark:to-[#0A0B0E] p-7 sm:p-11">
            <h2
              id="about-commitments"
              className="text-[clamp(1.65rem,3vw,2.25rem)] font-medium tracking-[-0.035em] text-[#141311] dark:text-[#F4F1EA]"
            >
              Why clients work with Sherin Tech Lab
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <CommitmentIcon name={item.iconName} />
                  <h3 className="text-[0.98rem] font-semibold text-[#141311] dark:text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="text-[0.89rem] leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="about-stack" className="mt-14">
          <h2
            id="about-stack"
            className="text-lg font-semibold tracking-[-0.02em] text-[#141311] dark:text-[#F4F1EA]"
          >
            Modern technology stack we engineer on
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
            We build on widely supported, maintainable frameworks and cloud infrastructure so your
            team is never locked into proprietary agency tools.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {TRUST_PLATFORMS.map((tech) => (
              <li
                key={tech}
                className="rounded-xl border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] px-4 py-2 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <PremiumButton variant="solid-glow" size="hero" onClick={onBookAudit}>
            Book a Free Technical Audit
          </PremiumButton>
          <AppLink
            to="/services"
            className="inline-flex h-[54px] items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.1] bg-white/75 dark:bg-[#101116]/75 px-6 text-sm font-medium text-[#141311] dark:text-[#F4F1EA]"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" />
          </AppLink>
        </div>
      </div>
    </div>
  );
}

export function FaqPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/faq'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-12">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
            Frequently Asked Questions · Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Clear answers before we <span className="serif-accent">write a line</span> of code.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Transparent answers on website development pricing in INR, AI automation and custom
            software budgets, delivery timelines, WhatsApp Business API integrations, and
            post-launch engineering support.
          </p>
        </div>
      </div>

      <FaqSection isDedicatedPage />

      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-[#101116] p-7">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.025em] text-[#141311] dark:text-[#F4F1EA]">
              Have a specific technical question?
            </h2>
            <p className="mt-1 text-sm text-[#5C5852] dark:text-[#98959F]">
              Send your project details or schedule a 30-minute technical audit call.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
              Book Free Audit
            </PremiumButton>
            <AppLink
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#141311]/15 dark:border-white/[0.12] px-5 text-xs font-semibold text-[#141311] dark:text-[#F4F1EA]"
            >
              <span>Go to Contact Page</span>
            </AppLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onBookAudit }: { onBookAudit: () => void }) {
  const meta = PAGE_SEO['/contact'];

  return (
    <div className="pt-[clamp(108px,11vw,144px)] pb-12">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 mb-12">
        <Breadcrumbs items={meta.breadcrumbs} />

        <div className="max-w-[760px]">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
            Contact Sherin Tech Lab
          </p>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium tracking-[-0.04em] leading-[1.03] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Start with a free <span className="serif-accent">technical audit</span>.
          </h1>
          <p className="mt-5 max-w-[60ch] text-[1.04rem] leading-[1.7] text-[#5C5852] dark:text-[#98959F]">
            Reach our engineering team directly by submitting a project brief below, scheduling a
            30-minute discovery call, or messaging us on email or WhatsApp. You receive a written
            scope and fixed quote within one working day.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <PremiumButton variant="solid-glow" size="nav" onClick={onBookAudit}>
              Schedule 30-Min Discovery Call
            </PremiumButton>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
            >
              <Mail className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
              <span>{SITE_EMAIL}</span>
            </a>
            <a
              href={SITE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141311] dark:text-[#F4F1EA] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
            >
              <MessageCircle className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
              <span>WhatsApp ({SITE_PHONE_DISPLAY})</span>
            </a>
          </div>
        </div>
      </div>

      <ContactSection />

      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 pb-8">
        <div className="grid gap-4 sm:grid-cols-3 text-sm text-[#5C5852] dark:text-[#98959F]">
          <div className="rounded-2xl border border-[#E5DFD3] dark:border-[#1A1B21] bg-white dark:bg-[#101116] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
              Response time
            </h2>
            <p className="mt-2">Direct engineering reply within one working day.</p>
          </div>
          <div className="rounded-2xl border border-[#E5DFD3] dark:border-[#1A1B21] bg-white dark:bg-[#101116] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
              Transparent quoting
            </h2>
            <p className="mt-2">
              Fixed-price itemised quotes—websites ₹6,000–₹25,000, automation ₹12,000–₹40,000.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5DFD3] dark:border-[#1A1B21] bg-white dark:bg-[#101116] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
              Global collaboration
            </h2>
            <p className="mt-2">
              Working with founders across India, US, UK, UAE, and Europe with live sprint overlap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage({ onBookAudit }: { onBookAudit: () => void }) {
  return (
    <div className="pt-[clamp(124px,14vw,176px)] pb-[clamp(88px,10vw,136px)] text-center">
      <div className="mx-auto w-full max-w-[680px] px-5 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9A681C] dark:text-[#E9B25E]">
          Error 404
        </p>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-medium tracking-[-0.04em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA]">
          This page could not be <span className="serif-accent">found</span>.
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-base leading-relaxed text-[#5C5852] dark:text-[#98959F]">
          The link may have moved or been mistyped. Explore Sherin Tech Lab&apos;s core pages below
          or book a free technical audit directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <AppLink
            to="/"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141311] dark:bg-[#E9B25E] px-6 text-sm font-semibold text-[#FAF7F2] dark:text-[#1B1305]"
          >
            <span>Return to Home</span>
          </AppLink>
          <PremiumButton variant="underline-fill" size="nav" onClick={onBookAudit}>
            Book Free Audit
          </PremiumButton>
        </div>

        <nav
          aria-label="Helpful site links"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-7 text-sm font-medium text-[#5C5852] dark:text-[#98959F]"
        >
          <AppLink to="/services" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Services
          </AppLink>
          <AppLink to="/process" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Our Process
          </AppLink>
          <AppLink to="/work" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Our Work
          </AppLink>
          <AppLink to="/about" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            About Us
          </AppLink>
          <AppLink to="/faq" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            FAQ
          </AppLink>
          <AppLink to="/contact" className="hover:text-[#9A681C] dark:hover:text-[#F8DCA6]">
            Contact Us
          </AppLink>
        </nav>
      </div>
    </div>
  );
}

export { FAQS };
