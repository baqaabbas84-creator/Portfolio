import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  MessageSquare,
  Bot,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export default function Contact({ onPlaceholderClick }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const isLiveForm = Boolean(CONTACT_INFO.formspreeEndpoint);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const payload = { ...formData };

    if (!isLiveForm) {
      setSubmittedData(payload);
      setFormData({ name: '', email: '', subject: '', message: '' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(CONTACT_INFO.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setSubmittedData(payload);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setErrorMsg('Unable to send message right now. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    {
      label: 'Email',
      value: SOCIAL_LINKS.email,
      href: SOCIAL_LINKS.email ? `mailto:${SOCIAL_LINKS.email}` : '',
      icon: Mail,
      accent: 'text-blue-400',
    },
    {
      label: 'Phone / WhatsApp',
      value: SOCIAL_LINKS.phone ? `+91 ${SOCIAL_LINKS.phone}` : '',
      href: SOCIAL_LINKS.phone ? `tel:+91${SOCIAL_LINKS.phone}` : '',
      icon: Phone,
      accent: 'text-emerald-400',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/baqa-abbas-77a8ba385',
      href: SOCIAL_LINKS.linkedin,
      icon: LinkedinIcon,
      accent: 'text-cyan-400',
    },
    {
      label: 'GitHub',
      value: 'github.com/baqaabbas84-creator',
      href: SOCIAL_LINKS.github,
      icon: GithubIcon,
      accent: 'text-violet-400',
    },
  ];

  const getWhatsAppUrl = (data) => {
    const text = `Hi Baqa, I'm ${data.name} (${data.email}).\nSubject: ${data.subject}\n\n${data.message}`;
    return `https://wa.me/91${SOCIAL_LINKS.phone}?text=${encodeURIComponent(text)}`;
  };

  const getMailtoUrl = (data) => {
    const body = `From: ${data.name} (${data.email})\n\n${data.message}`;
    return `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
      data.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
            Get In Touch
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-white">
            {CONTACT_INFO.heading}
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            {CONTACT_INFO.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactCards.map(({ label, value, href, icon: Icon, accent }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 block"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 ${accent}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {label}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white truncate">
                      {value}
                    </p>
                  </div>
                </a>
              ) : (
                <button
                  key={label}
                  type="button"
                  onClick={() => onPlaceholderClick(label)}
                  className="w-full text-left glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 ${accent}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {label}
                    </p>
                    <p className="text-sm text-slate-400 truncate">{value}</p>
                  </div>
                </button>
              )
            )}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8">
            <div className="mb-6 flex items-start gap-3 p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs sm:text-sm text-blue-200">
              <MessageSquare className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                Have a project idea, internship opportunity, or question? Send a
                message below and connect with me directly via Email or WhatsApp.
              </span>
            </div>

            {submittedData ? (
              <div className="py-6 space-y-5">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white">
                    Thanks for reaching out, {submittedData.name}!
                  </h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Your message is ready. Send it directly to Baqa via WhatsApp or
                    Email for the fastest reply.
                  </p>
                </div>

                {/* Instant Auto-Reply / Assistant Card */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/70 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-300 shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300 space-y-1">
                    <p className="font-semibold text-white">
                      Baqa&apos;s Assistant — Auto-Reply
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      Hi {submittedData.name}! Baqa is a B.Tech CSE student at AKTU
                      and typically responds within 24 hours. Use the quick buttons
                      below to deliver your message directly to his inbox or WhatsApp.
                    </p>
                  </div>
                </div>

                {/* Direct Send Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppUrl(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={getMailtoUrl(submittedData)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="text-sm font-medium text-cyan-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Write another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry or collaboration"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/70 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-rose-400">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/20 transition-all disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
