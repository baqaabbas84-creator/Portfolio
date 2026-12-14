import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  MapPin,
  Terminal,
  Code2,
  Cpu,
  User,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export default function Hero({ onPlaceholderClick }) {
  const socialItems = [
    {
      label: 'GitHub',
      href: SOCIAL_LINKS.github,
      icon: GithubIcon,
    },
    {
      label: 'LinkedIn',
      href: SOCIAL_LINKS.linkedin,
      icon: LinkedinIcon,
    },
    {
      label: 'Email',
      href: SOCIAL_LINKS.email ? `mailto:${SOCIAL_LINKS.email}` : '',
      icon: Mail,
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-violet-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs sm:text-sm font-medium text-cyan-300 border border-cyan-500/25">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span>{PERSONAL_INFO.status}</span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                Kanpur, India
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="text-gradient">{PERSONAL_INFO.name}</span>
            </h1>

            {/* Animated Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-lg sm:text-xl lg:text-2xl font-medium text-blue-200/90"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Intro Paragraph */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/25 transition-all"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 glass-card hover:bg-slate-800/70 hover:border-blue-500/40 transition-all"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              {socialItems.map(({ label, href, icon: Icon }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-blue-500/40 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ) : (
                  <button
                    key={label}
                    type="button"
                    onClick={() => onPlaceholderClick(label)}
                    aria-label={`${label} (Placeholder)`}
                    title={`${label} link not added yet`}
                    className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-all cursor-pointer"
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                )
              )}
            </div>
          </motion.div>

          {/* Right Column: Profile Placeholder & Floating Tech Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              {/* Rotating gradient ring */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/30 via-violet-500/30 to-cyan-400/30 blur-2xl animate-pulse"
              />

              {/* Main Profile Frame */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl p-1 bg-gradient-to-br from-blue-500/60 via-violet-500/50 to-cyan-400/60 shadow-2xl shadow-blue-950/50">
                <div className="w-full h-full rounded-[22px] bg-[#0a0f1f] flex flex-col items-center justify-center overflow-hidden relative">
                  {PERSONAL_INFO.profileImage ? (
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 space-y-3">
                      <div className="w-20 h-20 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-blue-400">
                        <User className="w-10 h-10" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-200">
                          Profile Photo Placeholder
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          Add <code className="text-cyan-300">/public/profile.jpg</code>
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
