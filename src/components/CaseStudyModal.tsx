import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { CaseStudy, ServiceCategory } from '../data/agencyData';
import { PremiumButton } from './PremiumButton';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onBookSimilar: (service: ServiceCategory) => void;
}

export function CaseStudyModal({ study, onClose, onBookSimilar }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 dark:bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-[26px] border border-[#E5DFD3] dark:border-[#24242C] bg-[#FAF7F2] dark:bg-gradient-to-b dark:from-[#14151B] dark:to-[#0A0B0E] p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(20,19,17,0.35)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7E7970] dark:text-[#98959F]">
                  {study.kind}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-1 text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]"
                >
                  {study.client}
                </h2>
                <p className="mt-1.5 text-sm font-semibold tabular-nums text-[#9A681C] dark:text-[#E9B25E]">
                  {study.metric}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D8D0C0] dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-[#5C5852] dark:text-[#98959F] transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-6">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#F8DCA6]">
                  The Bottleneck
                </h3>
                <p className="mt-1.5 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                  {study.challenge}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#F8DCA6]">
                  What We Engineered
                </h3>
                <p className="mt-1.5 text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
                  {study.solution}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#F8DCA6]">
                  Measured Production Impact
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {study.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-[#141311] dark:text-[#F4F1EA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A681C] dark:text-[#E9B25E]" />
                      <span className="tabular-nums">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-4">
                <p className="text-xs text-[#7E7970] dark:text-[#6E6B76]">
                  Stack:{' '}
                  <span className="text-[#5C5852] dark:text-[#98959F]">
                    {study.stack.join(' · ')}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <PremiumButton
                variant="solid-glow"
                size="nav"
                onClick={() => {
                  const targetService = study.service;
                  onClose();
                  onBookSimilar(targetService);
                }}
              >
                <span>Book a Similar Build</span>
                <ArrowRight className="h-4 w-4" />
              </PremiumButton>

              <button
                type="button"
                onClick={onClose}
                className="h-11 px-4 text-sm font-medium text-[#5C5852] dark:text-[#98959F] hover:text-[#141311] dark:hover:text-[#F4F1EA] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
