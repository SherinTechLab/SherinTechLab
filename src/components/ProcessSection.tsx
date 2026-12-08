import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';

interface ProcessSectionProps {
  onBookAudit: () => void;
}

export function ProcessSection({ onBookAudit }: ProcessSectionProps) {
  return (
    <section
      id="process"
      className="border-t border-[#E5DFD3] dark:border-[#1A1B21] py-[clamp(72px,8vw,124px)]"
    >
      <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:sticky lg:top-28"
        >
          <h2 className="text-[clamp(2rem,4.3vw,3.3rem)] font-medium tracking-[-0.038em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            A process built to remove <span className="serif-accent">surprises</span>.
          </h2>
          <p className="mt-4 max-w-[38ch] text-[1rem] leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
            From your initial audit to automated production launch, you always know what is being
            shipped this week, what it costs, and what you own.
          </p>

          <button
            type="button"
            onClick={onBookAudit}
            className="mt-7 inline-flex h-11 items-center gap-2 text-sm font-semibold text-[#9A681C] dark:text-[#F8DCA6] transition-colors hover:text-[#141311] dark:hover:text-[#E9B25E] group cursor-pointer"
          >
            <span className="border-b border-[#9A681C]/40 dark:border-[#E9B25E]/40 pb-0.5 group-hover:border-[#141311] dark:group-hover:border-[#E9B25E]">
              Start with Step 01: Free Audit
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>

        <div>
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group grid grid-cols-[auto_1fr] gap-5 border-t border-[#E5DFD3] dark:border-[#1A1B21] py-7 last:border-b"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[#D8D0C0] dark:border-[#24242C] bg-white dark:bg-white/[0.02] text-xs font-semibold tabular-nums text-[#7E7970] dark:text-[#6E6B76] transition-all duration-300 group-hover:border-[#9A681C]/60 dark:group-hover:border-[#E9B25E]/50 group-hover:bg-[#E9B25E]/15 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]">
                {step.number}
              </span>

              <div>
                <h3 className="text-[1.12rem] font-semibold tracking-[-0.022em] text-[#141311] dark:text-[#F4F1EA]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[54ch] text-[0.94rem] leading-[1.64] text-[#5C5852] dark:text-[#98959F]">
                  {step.summary}
                </p>
                <p className="mt-3 text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                  {step.meta}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
