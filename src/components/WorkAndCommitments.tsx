import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Clock, Lock, ShieldCheck } from 'lucide-react';
import {
  CASE_STUDIES,
  COMMITMENTS,
  type CaseStudy,
  type CommitmentItem,
} from '../data/agencyData';

interface WorkAndCommitmentsProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
}

function CommitmentIcon({ name }: { name: CommitmentItem['iconName'] }) {
  const iconClass = 'h-[19px] w-[19px] text-[#9A681C] dark:text-[#E9B25E]';
  switch (name) {
    case 'check':
      return <CheckCircle2 className={iconClass} />;
    case 'lock':
      return <Lock className={iconClass} />;
    case 'clock':
      return <Clock className={iconClass} />;
    case 'shield':
      return <ShieldCheck className={iconClass} />;
  }
}

export function WorkAndCommitments({ onOpenCaseStudy }: WorkAndCommitmentsProps) {
  return (
    <>
      {/* Selected Work */}
      <section
        id="work"
        className="border-t border-[#E5DFD3] dark:border-[#1A1B21] py-[clamp(72px,8vw,124px)]"
      >
        <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 sm:mb-14 grid gap-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-12"
          >
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.3vw,3.3rem)] font-medium tracking-[-0.038em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
              Work that had to <span className="serif-accent">hold up</span> in production.
            </h2>
            <p className="max-w-[44ch] text-[1rem] leading-[1.68] text-[#5C5852] dark:text-[#98959F] md:justify-self-end md:text-right">
              A selection of recent builds. Click any engagement to inspect the architecture, stack,
              and measured business outcomes.
            </p>
          </motion.div>

          <div className="border-t border-[#E5DFD3] dark:border-[#1A1B21]">
            {CASE_STUDIES.map((study, idx) => (
              <motion.button
                key={study.id}
                type="button"
                onClick={() => onOpenCaseStudy(study)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative grid w-full grid-cols-1 gap-4 border-b border-[#E5DFD3] dark:border-[#1A1B21] px-1 py-7 text-left transition-colors lg:grid-cols-[1.25fr_1.1fr_auto] lg:items-center lg:gap-8 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-4 inset-y-0 rounded-2xl bg-gradient-to-r from-[#E9B25E]/[0.12] dark:from-[#E9B25E]/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                    <h3 className="text-[clamp(1.35rem,2.3vw,1.8rem)] font-medium tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA] transition-colors duration-200 group-hover:text-[#9A681C] dark:group-hover:text-[#F8DCA6]">
                      {study.client}
                    </h3>
                    <span className="text-xs font-medium text-[#7E7970] dark:text-[#6E6B76]">
                      {study.kind}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                    {study.metric}
                  </p>
                </div>

                <p className="relative z-10 max-w-[46ch] text-[0.93rem] leading-[1.62] text-[#5C5852] dark:text-[#98959F]">
                  {study.summary}
                </p>

                <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A681C] dark:text-[#F8DCA6] whitespace-nowrap shrink-0">
                  <span>Inspect case study</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Four Commitments */}
      <section className="pb-[clamp(72px,8vw,124px)]">
        <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-gradient-to-b dark:from-[#121318] dark:to-[#0A0B0E] p-7 sm:p-11 lg:p-12 shadow-[0_14px_36px_-26px_rgba(20,19,17,0.16)] dark:shadow-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[85%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(233,178,94,0.14),transparent_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(233,178,94,0.09),transparent_68%)]"
            />

            <h2 className="relative z-10 max-w-[22ch] text-[clamp(1.65rem,3.2vw,2.35rem)] font-medium tracking-[-0.035em] leading-[1.1] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
              How we work, in four commitments.
            </h2>

            <div className="relative z-10 mt-8 sm:mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {COMMITMENTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2.5">
                  <CommitmentIcon name={item.iconName} />
                  <h3 className="text-[0.98rem] font-semibold tracking-[-0.018em] text-[#141311] dark:text-[#F4F1EA]">
                    {item.title}
                  </h3>
                  <p className="text-[0.89rem] leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
