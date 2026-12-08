import { useState, type FormEvent } from 'react';
import { ArrowUp, CheckCircle2, Instagram, Loader2, MessageCircle } from 'lucide-react';
import {
  SITE_EMAIL,
  SITE_INSTAGRAM_URL,
  SITE_WHATSAPP_URL,
} from '../data/seoConfig';
import { AppLink } from '../lib/router';

interface FooterProps {
  onBookAudit: () => void;
}

export function Footer({ onBookAudit }: FooterProps) {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const currentYear = new Date().getFullYear();

  async function handleQuickCapture(event: FormEvent) {
    event.preventDefault();
    setFeedback(null);

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setFeedback({ type: 'err', text: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not subscribe.');
      }

      setFeedback({ type: 'ok', text: data.message });
      setEmail('');
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Subscription failed. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-14 pb-8">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_0.75fr_1fr]">
          {/* Brand & Verified Socials */}
          <div>
            <AppLink
              to="/"
              className="inline-flex items-center group"
              aria-label="Sherin Tech Lab — Home"
            >
              <img
                src="/assets/sherin-logo-light.png"
                alt="Sherin Tech Lab logo"
                width={285}
                height={148}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="block dark:hidden h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <img
                src="/assets/sherin-logo-dark.png"
                alt="Sherin Tech Lab logo"
                width={285}
                height={148}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="hidden dark:block h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </AppLink>

            <p className="mt-4 max-w-[34ch] text-sm leading-[1.68] text-[#5C5852] dark:text-[#98959F]">
              Your fractional tech and growth department—helping startups and growing businesses
              ship high-converting websites, AI automation, custom software, and scalable ad
              systems.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={SITE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sherin Tech Lab on Instagram"
                className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#D8D0C0] dark:border-[#24242C] bg-white dark:bg-white/[0.02] text-[#5C5852] dark:text-[#98959F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A681C] dark:hover:border-[#E9B25E]/45 hover:bg-[#E9B25E]/10 hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Sherin Tech Lab on WhatsApp (+91 9472401306)"
                className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#D8D0C0] dark:border-[#24242C] bg-white dark:bg-white/[0.02] text-[#5C5852] dark:text-[#98959F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A681C] dark:hover:border-[#E9B25E]/45 hover:bg-[#E9B25E]/10 hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <nav aria-label="Services navigation">
            <p className="mb-4 text-xs font-semibold tracking-[0.04em] text-[#141311] dark:text-[#F4F1EA]">
              Services
            </p>
            <ul className="space-y-2.5 text-sm text-[#5C5852] dark:text-[#98959F]">
              <li>
                <AppLink
                  to="/services#websites"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  Custom web development
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/services#ai-bots"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  AI chatbots &amp; WhatsApp bots
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/services#custom-software"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  Custom software
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/services#digital-ads"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  Digital ads &amp; growth
                </AppLink>
              </li>
            </ul>
          </nav>

          {/* Company Column */}
          <nav aria-label="Company navigation">
            <p className="mb-4 text-xs font-semibold tracking-[0.04em] text-[#141311] dark:text-[#F4F1EA]">
              Company
            </p>
            <ul className="space-y-2.5 text-sm text-[#5C5852] dark:text-[#98959F]">
              <li>
                <AppLink
                  to="/about"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  About us
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/process"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  Our process
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/work"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  Our work
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/faq"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  FAQ
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/contact"
                  className="transition-colors hover:text-[#141311] dark:hover:text-[#F4F1EA]"
                >
                  Contact us
                </AppLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookAudit}
                  className="text-left transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6] cursor-pointer"
                >
                  Book free audit
                </button>
              </li>
            </ul>
          </nav>

          {/* Minimal Lead Capture */}
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.04em] text-[#141311] dark:text-[#F4F1EA]">
              Monthly growth teardown
            </p>
            <p className="text-[0.86rem] leading-[1.6] text-[#5C5852] dark:text-[#98959F]">
              One practical email a month: systems we shipped and conversion bottlenecks worth
              fixing.
            </p>
            <form onSubmit={handleQuickCapture} noValidate className="mt-3.5 flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@startup.com"
                autoComplete="email"
                className="h-11 min-w-0 flex-1 rounded-[9px] border border-[#D8D0C0] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] px-3 text-sm text-[#141311] dark:text-[#F4F1EA] placeholder:text-[#989389] dark:placeholder:text-[#5E5B66] focus:border-[#9A681C] dark:focus:border-[#E9B25E]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 items-center justify-center rounded-[9px] bg-[#141311] dark:bg-gradient-to-b dark:from-[#F6D49B] dark:to-[#E9B25E] px-4 text-xs font-semibold text-[#FAF7F2] dark:text-[#1B1305] whitespace-nowrap shrink-0 transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : 'Subscribe'}
              </button>
            </form>

            {feedback && (
              <p
                role="status"
                className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                  feedback.type === 'ok'
                    ? 'text-[#9A681C] dark:text-[#F8DCA6]'
                    : 'text-red-700 dark:text-red-300'
                }`}
              >
                {feedback.type === 'ok' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span>{feedback.text}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD3] dark:border-[#1A1B21] pt-6 text-xs text-[#7E7970] dark:text-[#6E6B76]">
          <span>© {currentYear} Sherin Tech Lab. All rights reserved.</span>

          <a
            href={`mailto:${SITE_EMAIL}`}
            className="text-[#5C5852] dark:text-[#98959F] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6]"
          >
            {SITE_EMAIL}
          </a>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#5C5852] dark:text-[#98959F] transition-colors hover:text-[#9A681C] dark:hover:text-[#F8DCA6] group cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
