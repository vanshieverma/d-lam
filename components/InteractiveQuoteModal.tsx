'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { company } from '@/data/company';

// Custom event trigger helper
export function openEnquiryModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-enquiry-modal'));
  }
}

export default function InteractiveQuoteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Listen for the custom open event
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsSuccess(false);
      setIsSubmitting(false);
      setError(null);
    };
    window.addEventListener('open-enquiry-modal', handleOpen);
    return () => window.removeEventListener('open-enquiry-modal', handleOpen);
  }, []);

  // Form submission handler using Web3Forms
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const category = formData.get('category') as string;
    const message = formData.get('message') as string;

    // Send to Web3Forms if access key is set
    if (company.web3FormsAccessKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: company.web3FormsAccessKey,
            name,
            email,
            phone,
            category,
            message,
            subject: `New Enquiry from ${name} - D Lam Infra`,
            from_name: 'D Lam Infra Website',
          }),
        });

        const result = await response.json();
        if (response.ok && result.success) {
          setIsSuccess(true);
        } else {
          throw new Error(result.message || 'Failed to submit enquiry.');
        }
      } catch (err: any) {
        console.error('Enquiry submission error:', err);
        setError(err.message || 'Could not send enquiry. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Mock / fallback warning in console for local developers
      console.warn(
        '%c[D Lam Infra] Web3Forms Access Key is not configured in `data/company.ts`.\n' +
        'Submission was mocked. To receive actual emails:\n' +
        '1. Get a free key at https://web3forms.com\n' +
        '2. Set the key in the `web3FormsAccessKey` property of `company` in `data/company.ts`.',
        'color: #d4af37; font-weight: bold; font-size: 13px;'
      );

      // Simulation delay
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSubmitting(false);
      setIsSuccess(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Dark Glassmorphic Backdrop */}
          <motion.div
            className="absolute inset-0 bg-ink/50 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Card */}
          <motion.div
            className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-xl border border-line dark:border-[#2D2A24] bg-bg dark:bg-[#12110E] shadow-2xl z-10"
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
          >
            {/* Header */}
            <div className="bg-green dark:bg-gold text-white px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between border-b border-line dark:border-[#2D2A24] sticky top-0 z-20">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-semibold">Send Enquiry</h3>
                <p className="text-white/70 text-xs mt-0.5">Let's discuss your project scope, design, and ideas</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-1.5 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-6">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {error && (
                      <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs rounded text-center">
                        {error}
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+91 98765 43210"
                          className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                        Project Category
                      </label>
                      <select
                        name="category"
                        className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold"
                      >
                        <option>Custom Home Construction</option>
                        <option>Turnkey Homes for Sale</option>
                        <option>Commercial & Offices</option>
                        <option>Retail Stores & Shops</option>
                        <option>Other / Custom Construction</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                        Message / Scope details *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Describe the scope, square footage, locations, and approximate timelines..."
                        className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded bg-green dark:bg-gold hover:bg-green-dark dark:hover:bg-gold/90 text-white font-semibold py-3 text-sm transition-colors disabled:opacity-70 mt-6"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Enquiry
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    className="py-10 text-center"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  >
                    {/* Dynamic checkmark draw */}
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green/10 dark:bg-gold/15 text-green dark:text-gold">
                      <motion.svg
                        className="h-8 w-8 text-green dark:text-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <motion.path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
                        />
                      </motion.svg>
                    </div>

                    <h4 className="font-display text-2xl font-bold text-green dark:text-gold mb-2">Enquiry Submitted!</h4>
                    <p className="text-muted dark:text-[#9A907E] text-sm max-w-sm mx-auto px-4 mb-6">
                      Thank you for reaching out. A representative from {company.name} will review your enquiry and contact you within 24 hours.
                    </p>

                    <button
                      onClick={() => setIsOpen(false)}
                      className="bg-gold text-white font-semibold px-6 py-2.5 rounded text-sm hover:opacity-90 transition-opacity"
                    >
                      Close Window
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
