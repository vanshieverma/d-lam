'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Check } from 'lucide-react';
import { company } from '@/data/company';

// Custom event trigger helper
export function openQuoteModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-quote-modal'));
  }
}

export default function InteractiveQuoteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Listen for the custom open event
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsSuccess(false);
      setIsSubmitting(false);
    };
    window.addEventListener('open-quote-modal', handleOpen);
    return () => window.removeEventListener('open-quote-modal', handleOpen);
  }, []);

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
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
            className="relative w-full max-w-lg overflow-hidden rounded-xl border border-line dark:border-[#2D2A24] bg-bg dark:bg-[#12110E] shadow-2xl z-10"
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
          >
            {/* Header */}
            <div className="bg-green dark:bg-gold text-white px-6 py-5 flex items-center justify-between border-b border-line dark:border-[#2D2A24]">
              <div>
                <h3 className="font-display text-xl font-semibold">Request a Quote</h3>
                <p className="text-white/70 text-xs mt-0.5">Let's discuss your project scope and timelines</p>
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
            <div className="p-6">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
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
                          placeholder="+91 98765 43210"
                          className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                        Project Category
                      </label>
                      <select className="w-full rounded border border-line dark:border-[#2D2A24] bg-surface dark:bg-[#1C1A16] px-4 py-2.5 text-sm text-ink dark:text-[#E8E2D5] outline-none transition-all focus:border-green dark:focus:border-gold">
                        <option>Roads & Highways</option>
                        <option>Industrial Shells & Warehouse</option>
                        <option>Civil & Commercial Structural</option>
                        <option>Site Development & Utility</option>
                        <option>Other / Custom Infrastructure</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#9A907E] mb-1.5">
                        Message / Scope details *
                      </label>
                      <textarea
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
                          Submit Request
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

                    <h4 className="font-display text-2xl font-bold text-green dark:text-gold mb-2">Request Submitted!</h4>
                    <p className="text-muted dark:text-[#9A907E] text-sm max-w-sm mx-auto px-4 mb-6">
                      Thank you for reaching out. A representative from {company.name} will review your message and contact you within 24 hours.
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
