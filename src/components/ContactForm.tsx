/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, Phone, Mail, Facebook, Twitter, Youtube, Dribbble, Sparkles } from 'lucide-react';
import TypingText from './TypingText';

interface ContactFormProps {
  onSuccess?: () => void;
}

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);

  // Fetch recent messages to showcase persistent backend connection in diagnostics feed
  const fetchRecentMessages = async () => {
    try {
      const response = await fetch('/api/contact/messages');
      if (response.ok) {
        const data = await response.json();
        setRecentMessages(data.messages || []);
      }
    } catch (err) {
      console.error('Could not fetch server-side contact messages:', err);
    }
  };

  useEffect(() => {
    fetchRecentMessages();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    const apiPayload = {
      name: formData.name.trim(),
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(apiPayload)
      });

      const result = await response.json();

      if (response.ok) {
        setSuccessMessage('Your request has been saved successfully!');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        fetchRecentMessages(); // Refresh message feed
        if (onSuccess) onSuccess();
      } else {
        setErrorMessage(result.error || 'Failed to submit. Please try again.');
      }
    } catch (err) {
      setErrorMessage('A network error occurred. Is the server online?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact-section" className="py-20 bg-bg-obsidian border-b border-border-chrome/60">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center space-x-2 text-primary font-bold text-sm tracking-widest uppercase mb-4">
            <span className="w-8 h-[1px] bg-primary/40"></span>
            <Sparkles className="w-4 h-4" />
            <span>Get In Touch</span>
            <span className="w-8 h-[1px] bg-primary/40"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-text-platinum mb-4">
            <TypingText text="Let's Connect" />
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-text-pewter font-light text-lg max-w-2xl text-center"
          >
            Feel free to reach out to me. I am always open to discussing new projects, creative ideas or <span className="text-primary font-medium">opportunities to be part of your visions</span>.
          </motion.p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          
          {/* Left: Contact Details */}
          <div className="lg:col-span-4 space-y-8">
            
            <div className="space-y-6">
              {/* Email item */}
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-text-pewter/60 uppercase tracking-widest block font-mono">MAIL ME</span>
                  <a href="mailto:sejalchaudhari.designer@gmail.com" className="text-sm sm:text-base font-bold text-text-platinum hover:text-primary transition-colors">
                    sejalchaudhari.designer@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone item */}
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-text-pewter/60 uppercase tracking-widest block font-mono">CALL ME</span>
                  <a href="tel:+919876543210" className="text-sm sm:text-base font-bold text-text-platinum hover:text-primary transition-colors">
                    +91 9537180781
                  </a>
                </div>
              </div>
            </div>
        </div>

          {/* Right: Input Form */}
          <div className="lg:col-span-8 rounded-[32px] border border-border-chrome bg-surface-slate-light p-8 sm:p-10  relative overflow-hidden">
            
            {/* Ambient subtle card glow */}
            <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-primary/5 blur-[80px]" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              
              <div className="grid gap-6 sm:grid-cols-3">
                {/* Name */}
                <div className="space-y-2">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="YOUR NAME"
                    className="w-full rounded-xl border border-border-chrome bg-bg-obsidian px-4 py-3 text-sm text-text-platinum placeholder-text-pewter/40 focus:border-primary focus:outline-none transition-colors uppercase"
                  />
                </div>

                {/* Email address */}
                <div className="space-y-2">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="YOUR EMAIL"
                    className="w-full rounded-xl border border-border-chrome bg-bg-obsidian px-4 py-3 text-sm text-text-platinum placeholder-text-pewter/40 focus:border-primary focus:outline-none transition-colors uppercase"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="YOUR SUBJECT"
                    className="w-full rounded-xl border border-border-chrome bg-bg-obsidian px-4 py-3 text-sm text-text-platinum placeholder-text-pewter/40 focus:border-primary focus:outline-none transition-colors uppercase"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <textarea
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="YOUR MESSAGE"
                  className="w-full rounded-xl border border-border-chrome bg-bg-obsidian px-4 py-3 text-sm text-text-platinum placeholder-text-pewter/40 focus:border-primary focus:outline-none transition-colors resize-none uppercase"
                />
              </div>

              {/* Errors & Success */}
              {errorMessage && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-xs text-red-400">
                  {errorMessage}
                </div>
              )}

              {successMessage && (
                <div className="flex items-start space-x-2.5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-xs text-primary font-medium">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative inline-flex items-center justify-between rounded-full bg-gradient-to-r from-primary to-hover-gold pl-6 pr-1 py-1 text-xs font-bold text-white uppercase tracking-wider   hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer overflow-hidden"
              >
                <span className="mr-6">{loading ? 'SENDING...' : 'SEND MESSAGE'}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-all">
                  <Send className="h-4 w-4" />
                </span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

