import { motion } from 'framer-motion';
import { Lightbulb, BookOpen, Code2 } from 'lucide-react';
import { ABOUT_INFO } from '../data/portfolioData';

const ICON_MAP = {
  Lightbulb,
  BookOpen,
  Code2,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            About Me
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-white">
            {ABOUT_INFO.heading}
          </h2>
          <div className="mt-6 space-y-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            {ABOUT_INFO.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </motion.div>

        {/* Three Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_INFO.highlights.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Code2;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 flex flex-col items-start"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} border flex items-center justify-center mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
