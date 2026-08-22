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

          {/* Interactive Vector Map Mockup */}
          <div className="relative aspect-video rounded-xl border border-line dark:border-[#38423A] bg-surface/40 dark:bg-[#1A1F1B]/40 overflow-hidden shadow-inner group">
            {/* Map Grid Background */}
            <motion.div
              className="absolute inset-0 origin-center p-4 flex items-center justify-center"
              animate={{ scale: mapScale }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {/* Fake abstract road network vector */}
              <svg className="w-full h-full opacity-35" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                {/* Horizontal main artery */}
                <path d="M 0 50 Q 50 35 100 50" strokeWidth="2.5" stroke="#6E6656" className="dark:stroke-[#B9C1BA]" />
                {/* Vertical road */}
                <path d="M 45 0 Q 55 50 45 100" strokeWidth="2.5" stroke="#6E6656" className="dark:stroke-[#B9C1BA]" />
                {/* Grid lines */}
                <circle cx="50" cy="50" r="30" stroke="#DCD3C2" className="dark:stroke-[#38423A]" strokeDasharray="3 3" />
                <circle cx="50" cy="50" r="15" stroke="#DCD3C2" className="dark:stroke-[#38423A]" strokeDasharray="3 3" />
                <path d="M 10 10 L 90 90" stroke="#DCD3C2" className="dark:stroke-[#38423A]" strokeWidth="0.5" />
                <path d="M 90 10 L 10 90" stroke="#DCD3C2" className="dark:stroke-[#38423A]" strokeWidth="0.5" />
              </svg>

              {/* Pulsing Pin */}
              <div className="absolute top-[46%] left-[48%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                {/* Pulsing rings */}
                <span className="absolute inline-flex h-10 w-10 rounded-full bg-gold/30 opacity-75 animate-ping" />
                <span className="absolute inline-flex h-5 w-5 rounded-full bg-green/20 opacity-75 animate-ping" />
                
                {/* Center marker Pin */}
                <div className="relative h-6 w-6 rounded-full bg-green border-2 border-white shadow flex items-center justify-center text-white">
                  <MapPin size={12} className="text-white" />
                </div>
                
                {/* Location label */}
                <div className="bg-green text-white font-display text-[9px] font-bold tracking-wider px-2 py-0.5 rounded shadow mt-1">
                  MOHALI
                </div>
              </div>
            </motion.div>

            {/* Map Zoom Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 z-20">
              <button
                onClick={() => setMapScale(prev => Math.min(prev + 0.25, 2))}
                className="w-8 h-8 rounded bg-surface dark:bg-[#1A1F1B] hover:bg-bg dark:hover:bg-[#101310] border border-line dark:border-[#38423A] flex items-center justify-center text-green dark:text-gold shadow transition-colors active:scale-95"
                aria-label="Zoom In"
              >
                <Plus size={14} />
              </button>
              <button
                onClick={() => setMapScale(prev => Math.max(prev - 0.25, 0.75))}
                className="w-8 h-8 rounded bg-surface dark:bg-[#1A1F1B] hover:bg-bg dark:hover:bg-[#101310] border border-line dark:border-[#38423A] flex items-center justify-center text-green dark:text-gold shadow transition-colors active:scale-95"
                aria-label="Zoom Out"
              >
                <Minus size={14} />
              </button>
            </div>

            {/* Compass badge */}
            <div className="absolute top-4 left-4 bg-surface/80 dark:bg-[#1A1F1B]/80 backdrop-blur px-2.5 py-1.5 rounded border border-line dark:border-[#38423A] text-[9px] font-semibold text-muted dark:text-[#B9C1BA]">
              NORTH REGION ARTERY MOCK
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
