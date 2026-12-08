import { motion } from 'motion/react';
import { ArrowUpRight, Bot, Code2, LayoutTemplate, Megaphone } from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/agencyData';

interface ServicesBentoProps {
  onSelectService: (category: ServiceCategory) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#9A681C] dark:text-[#F8DCA6]';
  switch (name) {
    case 'layout':
      return <LayoutTemplate className={iconClass} />;
    case 'bot':
      return <Bot className={iconClass} />;
    case 'code':
      return <Code2 className={iconClass} />;
    case 'megaphone':
      return <Megaphone className={iconClass} />;
  }
}

export function ServicesBento({ onSelectService }: ServicesBentoProps) {
  return (
    <section id="services" className="py-[clamp(72px,8vw,124px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-14 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12"
        >
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.3vw,3.3rem)] font-medium tracking-[-0.038em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Four things we do <span className="serif-accent">exceptionally</span> well.
          </h2>
          <p className="max-w-[44ch] text-[1rem] leading-[1.68] text-[#5C5852] dark:text-[#98959F] md:justify-self-end md:text-right">
            Most agencies sell you a bloated package. We diagnose the bottleneck first, then build
            the exact engineering and growth system that moves revenue.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`${service.colSpanClass} bento-card-border group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#0C0D11]/98 p-6 sm:p-7 shadow-[0_12px_32px_-24px_rgba(20,19,17,0.16)] dark:shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-[#9A681C]/40 dark:hover:border-[#E9B25E]/30 hover:shadow-[0_24px_48px_-28px_rgba(20,19,17,0.18)] dark:hover:shadow-[0_24px_48px_-34px_rgba(0,0,0,0.95)]`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,178,94,0.14),transparent_68%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#9A681C]/25 dark:border-[#E9B25E]/25 bg-gradient-to-br from-[#E9B25E]/20 to-[#E9B25E]/5 transition-all duration-300 group-hover:border-[#9A681C]/50 dark:group-hover:border-[#E9B25E]/55">
                  <ServiceIcon name={service.iconName} />
                </div>
                <span className="text-xs font-semibold tabular-nums tracking-[0.06em] text-[#7E7970] dark:text-[#6E6B76]">
                  {service.index}
                </span>
              </div>

              <div className="relative z-10 mt-6">
                <h3 className="text-[1.22rem] font-semibold tracking-[-0.024em] text-[#141311] dark:text-[#F4F1EA]">
                  {service.title}
                </h3>
                <p className="mt-2.5 max-w-[46ch] text-[0.93rem] leading-[1.64] text-[#5C5852] dark:text-[#98959F]">
                  {service.description}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEE8DC] dark:border-[#1A1B21] pt-4">
                <p className="text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
                  {service.capabilities.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.category)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A681C] dark:text-[#F8DCA6] whitespace-nowrap shrink-0 transition-colors hover:text-[#141311] dark:hover:text-[#E9B25E] cursor-pointer"
                >
                  <span>Scope this</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
