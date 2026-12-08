import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/agencyData';

interface FaqSectionProps {
  isDedicatedPage?: boolean;
}

export function FaqSection({ isDedicatedPage = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className={
        isDedicatedPage
          ? 'py-[clamp(48px,5vw,76px)]'
          : 'border-t border-[#E5DFD3] dark:border-[#1A1B21] py-[clamp(72px,8vw,124px)]'
      }
    >
      <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-14 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:sticky lg:top-28"
        >
          <h2 className="text-[clamp(2rem,4.3vw,3.3rem)] font-medium tracking-[-0.038em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
            Questions worth <span className="serif-accent">asking</span>.
          </h2>
          <p className="mt-4 max-w-[34ch] text-[0.96rem] leading-[1.66] text-[#5C5852] dark:text-[#98959F]">
            If yours is not listed here, email{' '}
            <a
              href="mailto:info.sherintechlab@gmail.com"
              className="text-[#141311] dark:text-[#F4F1EA] underline decoration-[#9A681C]/45 dark:decoration-[#E9B25E]/40 underline-offset-4 hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
            >
              info.sherintechlab@gmail.com
            </a>{' '}
            — our engineering leads answer every inquiry directly.
          </p>
        </motion.div>

        <div className="border-b border-[#E5DFD3] dark:border-[#1A1B21]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="border-t border-[#E5DFD3] dark:border-[#1A1B21]">
                <h3 className="m-0 text-base font-medium">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-5 py-5 sm:py-6 text-left text-[1rem] font-medium tracking-[-0.018em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#9A681C]/60 dark:border-[#E9B25E]/50 text-[#9A681C] dark:text-[#F8DCA6]'
                          : 'border-[#D8D0C0] dark:border-[#24242C] text-[#7E7970] dark:text-[#98959F]'
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pr-10 text-[0.93rem] leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
