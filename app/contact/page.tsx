'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Check, Plus, Minus } from 'lucide-react';
import { company } from '@/data/company';
import Reveal from '@/components/Reveal';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Interactive Map State
  const [mapScale, setMapScale] = useState(1);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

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
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            category: 'Contact Page Inquiry',
            subject: `New Enquiry from ${formData.name} - D Lam Infra`,
            from_name: 'D Lam Infra Contact Page',
          }),
        });

        const result = await response.json();
        if (response.ok && result.success) {
          setIsSuccess(true);
          setFormData({ name: '', email: '', phone: '', message: '' });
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
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-8 py-20 min-h-[80vh]">
      {/* Title */}
      <div className="mb-14">
        <Reveal direction="down" distance={12}>
          <div className="text-gold text-xs font-semibold uppercase tracking-widest mb-3">Get in Touch</div>
        </Reveal>
        <Reveal delay={0.05} direction="up" distance={16}>
          <h1 className="font-display text-4xl font-semibold text-green">
            Contact D Lam Infra
          </h1>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-start">
        {/* Left: Contact Form */}
        <Reveal delay={0.1} direction="right" distance={20}>
          <div className="bg-surface dark:bg-[#1A1F1B] border border-line dark:border-[#38423A] rounded-xl p-8 shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-green dark:text-gold mb-6">Send an enquiry</h2>
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs rounded text-center">
                      {error}
                    </div>
                  )}
                  
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full border border-line dark:border-[#38423A] rounded px-4 py-3.5 bg-bg/30 dark:bg-[#101310]/30 focus:bg-surface dark:focus:bg-[#1A1F1B] focus:outline-none focus:border-green dark:focus:border-gold text-sm text-ink dark:text-[#EDF2ED] transition-all"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email address"
                      className="w-full border border-line dark:border-[#38423A] rounded px-4 py-3.5 bg-bg/30 dark:bg-[#101310]/30 focus:bg-surface dark:focus:bg-[#1A1F1B] focus:outline-none focus:border-green dark:focus:border-gold text-sm text-ink dark:text-[#EDF2ED] transition-all"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className="w-full border border-line dark:border-[#38423A] rounded px-4 py-3.5 bg-bg/30 dark:bg-[#101310]/30 focus:bg-surface dark:focus:bg-[#1A1F1B] focus:outline-none focus:border-green dark:focus:border-gold text-sm text-ink dark:text-[#EDF2ED] transition-all"
                    />
                  </div>

                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project scope, location, and timeline details..."
                    className="w-full border border-line dark:border-[#38423A] rounded px-4 py-3.5 bg-bg/30 dark:bg-[#101310]/30 focus:bg-surface dark:focus:bg-[#1A1F1B] focus:outline-none focus:border-green dark:focus:border-gold text-sm text-ink dark:text-[#EDF2ED] transition-all"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-green dark:bg-gold text-white px-8 py-4 rounded font-semibold text-sm hover:bg-green-dark dark:hover:bg-gold/90 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 shadow disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Submitting...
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
                  key="success-screen"
                  className="py-12 text-center"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green/10 text-green">
                    <motion.svg
                      className="h-8 w-8 text-green"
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
                  
                  <h3 className="font-display text-2xl font-bold text-green mb-3">Message Sent!</h3>
                  <p className="text-muted text-sm max-w-md mx-auto mb-8 px-4 leading-relaxed">
                    Thank you. We have received your inquiry. An infrastructure manager will compile standard project estimates and follow up shortly.
                  </p>
                  
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="border border-green text-green px-6 py-2.5 rounded font-semibold text-xs hover:bg-green hover:text-white transition-all"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Right: Contact Details & Vector Map */}
        <Reveal delay={0.18} direction="left" distance={20} className="space-y-10">
          <div>
            <h2 className="font-display text-2xl font-semibold text-green mb-6">Office Details</h2>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#B9C1BA] mb-1">Phone</div>
                  <a href={`tel:${company.phone}`} className="text-ink dark:text-[#EDF2ED] font-medium hover:text-green dark:hover:text-gold transition-colors">
                    {company.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#B9C1BA] mb-1">Email</div>
                  <a href={`mailto:${company.email}`} className="text-ink dark:text-[#EDF2ED] font-medium hover:text-green dark:hover:text-gold transition-colors">
                    {company.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted dark:text-[#B9C1BA] mb-1">Head Office</div>
                  <span className="text-muted dark:text-[#B9C1BA] leading-relaxed block text-sm">
                    {company.address}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Google Maps Embed */}
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-sm border border-line dark:border-[#38423A] bg-surface">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full dark:opacity-90 dark:contrast-125 dark:grayscale-[0.1]"
            />
          </div>
        </Reveal>
      </div>
    </main>
  );
}
