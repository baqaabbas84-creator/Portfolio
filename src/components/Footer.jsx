import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export default function Footer({ onPlaceholderClick }) {
  const socialItems = [
    { label: 'GitHub', href: SOCIAL_LINKS.github, icon: GithubIcon },
    { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, icon: LinkedinIcon },
    {
      label: 'Email',
      href: SOCIAL_LINKS.email ? `mailto:${SOCIAL_LINKS.email}` : '',
      icon: Mail,
    },
  ];

  return (
    <footer className="border-t border-slate-800/80 bg-[#040610]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="text-2xl font-display font-extrabold text-gradient"
            >
              {PERSONAL_INFO.logoText}
            </a>
            <p className="mt-1 text-sm font-medium text-slate-300">
              {PERSONAL_INFO.name}
            </p>
            <p className="text-xs text-slate-500">
              {PERSONAL_INFO.educationShort} • {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialItems.map(({ label, href, icon: Icon }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ) : (
                <button
                  key={label}
                  type="button"
                  onClick={() => onPlaceholderClick(label)}
                  aria-label={`${label} (Placeholder)`}
                  className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 text-center text-xs sm:text-sm text-slate-500">
          Copyright &copy; 2026 {PERSONAL_INFO.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
