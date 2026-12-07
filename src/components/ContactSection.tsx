import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send, X } from 'lucide-react';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const email = 'pollylemerle.44@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const openInquiry = () => {
    setSubmitted(false);
    setInquiryOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-light-primary-container text-light-on-primary"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-primary-container block mb-4">
            05 / Paris, France
          </span>
          <h2 className="font-display text-[38px] leading-[38px] md:text-[72px] md:leading-[68px] tracking-[-0.02em] uppercase text-light-on-primary">
            Let’s Create Something Together.
          </h2>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-light-on-primary/25 pt-6 lg:pt-0 lg:pl-8">
          <div className="flex flex-col gap-2">
            <a
              href={`mailto:${email}`}
              className="font-title text-xl font-medium text-light-on-primary underline underline-offset-4 hover:text-light-on-primary-container break-all transition-colors"
            >
              {email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 self-start font-label text-xs uppercase tracking-wider text-light-on-primary/80 hover:text-light-on-primary transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>

          <p className="font-body text-sm leading-[21px] text-light-on-primary/80">
            Paris, France
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={openInquiry}
              data-cursor="MAIL"
              className="inline-flex items-center gap-2 rounded-full bg-light-surface text-light-on-surface px-5 py-2.5 font-label text-xs uppercase tracking-wider hover:bg-light-inverse-surface hover:text-light-inverse-on-surface transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send Inquiry</span>
            </button>
            <a
              href="https://www.linkedin.com/in/polly-lemerle/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-light-on-primary/40 px-5 py-2.5 font-label text-xs uppercase tracking-wider text-light-on-primary hover:bg-light-surface hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Direct Collaboration Inquiry Modal */}
      {inquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={() => setInquiryOpen(false)}
          className="fixed inset-0 z-50 bg-light-scrim/85 overflow-y-auto p-4 md:p-10 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-light-surface text-light-on-surface p-6 md:p-8 border border-light-on-surface"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-4 mb-6">
              <div>
                <span className="font-label text-xs uppercase tracking-wider text-light-primary-container block mb-1">
                  Direct Contact · Email
                </span>
                <h3
                  id="inquiry-modal-title"
                  className="font-display text-[32px] leading-[34px] uppercase text-light-on-surface"
                >
                  Press &amp; Creative Inquiry
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close inquiry dialog"
                className="w-10 h-10 rounded-full border border-light-on-surface flex items-center justify-center hover:bg-light-primary-container hover:text-light-on-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 flex flex-col gap-4">
                <div className="bg-light-primary-container text-light-on-primary p-5">
                  <span className="font-label text-xs uppercase tracking-wider text-light-on-primary-container block mb-1">
                    Inquiry Prepared
                  </span>
                  <p className="font-title text-lg font-medium">
                    Thank you, {senderName}. Your message is ready to send to {email}.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry — ${senderName}`
                    )}&body=${encodeURIComponent(
                      `From: ${senderName} (${senderEmail})\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-full bg-light-primary-container text-light-on-primary px-5 py-2.5 font-label text-xs uppercase tracking-wider hover:bg-light-inverse-surface transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open in Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSenderName('');
                      setSenderEmail('');
                      setMessage('');
                      setInquiryOpen(false);
                    }}
                    className="rounded-full border border-light-on-surface px-5 py-2.5 font-label text-xs uppercase tracking-wider hover:bg-light-on-surface hover:text-light-surface transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-label text-xs uppercase tracking-wider text-light-on-surface-variant mb-1.5"
                  >
                    Name / House
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Camille Laurent — Maison / Studio"
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-low border border-light-outline-variant font-body text-sm text-light-on-surface focus:outline-none focus:border-light-primary-container"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block font-label text-xs uppercase tracking-wider text-light-on-surface-variant mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="camille@studio.fr"
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-low border border-light-outline-variant font-body text-sm text-light-on-surface focus:outline-none focus:border-light-primary-container"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block font-label text-xs uppercase tracking-wider text-light-on-surface-variant mb-1.5"
                  >
                    Project / Press Opportunity
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details regarding editorial direction, showroom press relations, or campaign collaborations..."
                    className="w-full px-3.5 py-2.5 bg-light-surface-container-low border border-light-outline-variant font-body text-sm text-light-on-surface focus:outline-none focus:border-light-primary-container"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(false)}
                    className="px-4 py-2.5 font-label text-xs uppercase tracking-wider text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-light-primary-container text-light-on-primary px-6 py-2.5 font-label text-xs uppercase tracking-wider hover:bg-light-inverse-surface transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Prepare Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
