import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Loader2, Mail, MessageCircle } from 'lucide-react';
import type { ServiceCategory } from '../data/agencyData';
import { PremiumButton } from './PremiumButton';

const SERVICE_OPTIONS: ServiceCategory[] = [
  'Premium High-Converting Websites',
  'AI Automation & Chatbots',
  'Custom Software',
  'Digital Ads & Performance Marketing',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your name.');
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
          type: 'project_brief',
          name: trimmedName,
          email: trimmedEmail,
          service,
          message: message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit project brief.');
      }

      setConfirmation({
        referenceId: data.referenceId,
        message: data.message,
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="pb-[clamp(72px,8vw,124px)]">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative grid gap-8 overflow-hidden rounded-[30px] border border-[#E5DFD3] dark:border-[#E9B25E]/20 bg-white dark:bg-gradient-to-b dark:from-[#14151B]/95 dark:to-[#09090C]/98 p-6 sm:p-10 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-14 lg:p-14 shadow-[0_18px_46px_-28px_rgba(20,19,17,0.16)] dark:shadow-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-8 h-72 w-80 rounded-full bg-[radial-gradient(circle,rgba(233,178,94,0.16),transparent_68%)]"
          />

          <div className="relative z-10">
            <h2 className="max-w-[16ch] text-[clamp(1.9rem,4vw,2.9rem)] font-medium tracking-[-0.04em] leading-[1.04] text-[#141311] dark:text-[#F4F1EA] [text-wrap:balance]">
              Tell us what is slowing you down.
            </h2>
            <p className="mt-4 max-w-[42ch] text-[1rem] leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
              Send a few lines about your startup and current bottlenecks. You will get a written
              scope, realistic timeline, and fixed quote within one working day.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="mailto:info.sherintechlab@gmail.com"
                className="inline-flex items-center gap-2.5 border-b border-[#9A681C]/40 dark:border-[#E9B25E]/35 pb-1.5 text-[0.95rem] font-medium tracking-[-0.012em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C] dark:hover:border-[#E9B25E] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                <Mail className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
                <span>info.sherintechlab@gmail.com</span>
              </a>

              <a
                href="https://wa.me/919472401306?text=Hi%20Sherin%20Tech%20Lab%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[#9A681C]/40 dark:border-[#E9B25E]/35 pb-1.5 text-[0.95rem] font-medium tracking-[-0.012em] text-[#141311] dark:text-[#F4F1EA] transition-colors hover:border-[#9A681C] dark:hover:border-[#E9B25E] hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                <MessageCircle className="h-4 w-4 text-[#9A681C] dark:text-[#E9B25E]" />
                <span>WhatsApp (+91 94724 01306)</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative z-10 grid gap-3.5 rounded-[18px] border border-[#E5DFD3] dark:border-white/[0.08] bg-[#FAF7F2]/85 dark:bg-[#08080A]/65 p-5 sm:p-7 backdrop-blur-md"
          >
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label
                  htmlFor="brief-name"
                  className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                >
                  Your name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ayesha Khan"
                  autoComplete="name"
                  className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] transition-colors focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                />
              </div>

              <div className="grid gap-1.5">
                <label
                  htmlFor="brief-email"
                  className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
                >
                  Work email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@startup.com"
                  autoComplete="email"
                  className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] transition-colors focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="brief-service"
                className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
              >
                What do you need?
              </label>
              <select
                id="brief-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="h-11 w-full rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-[#101116] px-3.5 text-sm text-[#141311] dark:text-[#F4F1EA] transition-colors focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-white dark:bg-[#14151B] text-[#141311] dark:text-[#F4F1EA]">
                    {opt}
                  </option>
                ))}
                <option value="Full-Stack Growth Bundle" className="bg-white dark:bg-[#14151B] text-[#141311] dark:text-[#F4F1EA]">
                  Not sure yet — recommend after audit
                </option>
              </select>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="brief-message"
                className="text-xs font-medium text-[#5C5852] dark:text-[#98959F]"
              >
                Project context
              </label>
              <textarea
                id="brief-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are you trying to build, automate, or scale, and by when?"
                className="w-full resize-y rounded-[10px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3.5 py-3 text-sm leading-relaxed text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] transition-colors focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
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

            {confirmation && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg border border-[#9A681C]/35 dark:border-[#E9B25E]/35 bg-[#E9B25E]/15 dark:bg-[#E9B25E]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#5C3D0C] dark:text-[#F8DCA6]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A681C] dark:text-[#E9B25E]" />
                <div>
                  <p className="font-semibold">
                    Brief logged · Reference{' '}
                    <span className="tabular-nums">{confirmation.referenceId}</span>
                  </p>
                  <p className="mt-0.5 opacity-90">{confirmation.message}</p>
                </div>
              </div>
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
                  <span>Sending brief...</span>
                </>
              ) : (
                <span>Send project brief</span>
              )}
            </PremiumButton>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
