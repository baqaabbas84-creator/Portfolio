import { motion } from 'framer-motion';
import { Terminal, Layout, Server, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Terminal,
  Layout,
  Server,
  Database,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
            Technical Stack
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-white">
            Skills &amp; Technologies
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Core languages, frameworks, databases, and developer tools I work with.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = ICON_MAP[group.iconName] || Terminal;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group glass-card glass-card-hover rounded-2xl p-6 ${group.bgGlow}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${group.color}`} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-slate-900/80 text-slate-200 border border-slate-700/60 hover:border-blue-500/40 transition-colors"
                    >
                      {skill.name}
                      {skill.badge && (
                        <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                          {skill.badge}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
