import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS } from '../data/portfolioData';

export default function Projects({ onPlaceholderClick }) {
  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400">
            Featured Work
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold text-white">
            My Projects
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            Practical applications and concepts built to solve real-world problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between relative"
            >
              {/* Subtle top gradient banner */}
              <div
                aria-hidden="true"
                className={`h-24 w-full bg-gradient-to-br ${project.accentGradient} border-b border-slate-800/70 flex items-center px-6`}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700/70 flex items-center justify-center text-cyan-400 shadow-inner">
                  <FolderGit2 className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl font-display font-bold text-white mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono rounded-md bg-slate-800/80 text-cyan-300 border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-slate-800/80 hover:bg-slate-700/80 text-white border border-slate-700/70 transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onPlaceholderClick(`${project.title} GitHub Repository`)
                        }
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-slate-800/50 hover:bg-slate-800 text-slate-300 border border-slate-700/50 transition-colors cursor-pointer"
                      >
                        <GithubIcon className="w-4 h-4" />
                        GitHub
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-blue-600/15 text-blue-300 border border-blue-500/30 cursor-default"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
