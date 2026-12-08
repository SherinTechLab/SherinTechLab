import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, Loader2, X } from 'lucide-react';
import { PREFERRED_SLOTS, type ServiceCategory } from '../data/agencyData';
import { PremiumButton } from './PremiumButton';

interface DiscoveryModalProps {
  isOpen: boolean;
  initialService: ServiceCategory | null;
  onClose: () => void;
}

const SERVICE_CHOICES: ServiceCategory[] = [
  'Premium High-Converting Websites',
  'AI Automation & Chatbots',
  'Custom Software',
  'Digital Ads & Performance Marketing',
];

export function DiscoveryModal({ isOpen, initialService, onClose }: DiscoveryModalProps) {
  const [service, setService] = useState<ServiceCategory>(
    initialService ?? 'Premium High-Converting Websites',
  );
  const [preferredSlot, setPreferredSlot] = useState<string>(PREFERRED_SLOTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companyUrl, setCompanyUrl] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  function resetAndClose() {
    setError(null);
    setSubmittedRef(null);
    onClose();
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'discovery_call',
          name: trimmedName,
          email: trimmedEmail,
          service,
          preferredSlot,
          companyUrl: companyUrl.trim(),
          message: message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not book discovery call.');
      }

      setSubmittedRef({
        referenceId: data.referenceId,
        message: data.message,
      });
      setName('');
      setEmail('');
      setCompanyUrl('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 dark:bg-black/75 p-4 backdrop-blur-md"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="discovery-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[26px] border border-[#E5DFD3] dark:border-[#E9B25E]/25 bg-[#FAF7F2] dark:bg-gradient-to-b dark:from-[#14151B] dark:to-[#0A0B0E] p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(20,19,17,0.35)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.04em] text-[#9A681C] dark:text-[#E9B25E]">
                  30-Minute Technical Audit
                </p>
                <h2
                  id="discovery-modal-title"
                  className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-[#141311] dark:text-[#F4F1EA]"
                >
                  Book a Discovery Call
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#D8D0C0] dark:border-white/[0.1] bg-white dark:bg-white/[0.04] text-[#5C5852] dark:text-[#98959F] transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedRef ? (
              <div className="mt-6 rounded-2xl border border-[#9A681C]/30 dark:border-[#E9B25E]/30 bg-white dark:bg-[#E9B25E]/[0.07] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#9A681C] dark:text-[#E9B25E]" />
                <h3 className="mt-3 text-lg font-semibold text-[#141311] dark:text-[#F4F1EA]">
                  Audit Request Confirmed
                </h3>
                <p className="mt-1 text-xs font-semibold tabular-nums text-[#9A681C] dark:text-[#F8DCA6]">
                  Reference ID: {submittedRef.referenceId}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5852] dark:text-[#98959F]">
                  {submittedRef.message}
                </p>
                <PremiumButton
                  variant="solid-glow"
                  size="nav"
                  onClick={resetAndClose}
                  className="mt-6 px-7"
                >
                  Done
                </PremiumButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-4">
                <div className="grid gap-2">
                  <span className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]">
                    Primary focus area
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SERVICE_CHOICES.map((option) => {
                      const active = service === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setService(option)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'border-[#9A681C] dark:border-[#E9B25E]/65 bg-[#E9B25E]/20 dark:bg-[#E9B25E]/15 text-[#141311] dark:text-[#F8DCA6]'
                              : 'border-[#E5DFD3] dark:border-[#24242C] bg-white dark:bg-white/[0.02] text-[#5C5852] dark:text-[#98959F] hover:border-[#9A681C]/40 dark:hover:border-white/20 hover:text-[#141311] dark:hover:text-[#F4F1EA]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-1.5">
                  <label
                    htmlFor="modal-slot"
                    className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                  >
                    Preferred call window
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A681C] dark:text-[#E9B25E]" />
                    <select
                      id="modal-slot"
                      value={preferredSlot}
                      onChange={(e) => setPreferredSlot(e.target.value)}
                      className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-[#101116] pl-10 pr-4 text-sm text-[#141311] dark:text-[#F4F1EA] focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                    >
                      {PREFERRED_SLOTS.map((slot) => (
                        <option
                          key={slot}
                          value={slot}
                          className="bg-white dark:bg-[#14151B] text-[#141311] dark:text-[#F4F1EA]"
                        >
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="grid gap-1.5">
                    <label
                      htmlFor="modal-name"
                      className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                    >
                      Your name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Mehta"
                      className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-1.5">
                    <label
                      htmlFor="modal-email"
                      className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                    >
                      Work email
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@startup.io"
                      className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-1.5">
                  <label
                    htmlFor="modal-url"
                    className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                  >
                    Website or startup link (optional)
                  </label>
                  <input
                    id="modal-url"
                    type="url"
                    value={companyUrl}
                    onChange={(e) => setCompanyUrl(e.target.value)}
                    placeholder="https://yourstartup.com"
                    className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                  />
                </div>

                <div className="grid gap-1.5">
                  <label
                    htmlFor="modal-notes"
                    className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                  >
                    What bottleneck should we audit?
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Low landing page conversion, need WhatsApp support bot, or custom CRM..."
                    className="w-full resize-y rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-200"
                  >
                    {error}
                  </p>
                )}

                <PremiumButton
                  type="submit"
                  variant="solid-glow"
                  size="hero"
                  disabled={submitting}
                  className="mt-1 h-12 w-full"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Booking audit...</span>
                    </>
                  ) : (
                    <span>Confirm Free Audit Call</span>
                  )}
                </PremiumButton>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
