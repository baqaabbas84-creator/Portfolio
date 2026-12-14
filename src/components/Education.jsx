import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Academic Background
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-white">
            Education
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-8 sm:pl-10 border-l-2 border-slate-800 space-y-10">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[41px] sm:-left-[49px] top-1 w-5 h-5 rounded-full bg-[#050814] border-2 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />

              <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-base font-medium text-cyan-300">
                        {edu.field}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-800/80 text-slate-300 border border-slate-700/70">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
                    {edu.period}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300 mb-4">
                  <span className="font-medium">{edu.institution}</span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    {edu.location}
                  </span>
                </div>

                <ul className="space-y-2 text-sm sm:text-base text-slate-400 list-disc list-inside">
                  {edu.highlights.map((point, pIdx) => (
                    <li key={pIdx}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
