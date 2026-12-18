import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // EDUCATION"
          title="Academic Background"
          description="Undergraduate computer applications education providing a solid base in software development, OOP, and databases."
        />

        <div className="grid gap-6">
          {EDUCATION.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card rounded-3xl p-6 transition-all duration-200 hover:border-purple-500/40 hover:shadow-glow-purple sm:p-8"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600/15 to-blue-600/15 text-purple-600 ring-1 ring-purple-500/25 dark:text-purple-400">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-purple-600 dark:text-purple-400">
                      {edu.institution}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-blue-500" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-purple-500" />
                        {edu.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-purple-500/30 bg-purple-500/10 px-4 py-2.5 font-mono text-sm font-bold text-purple-700 dark:text-purple-300 md:self-center">
                  <Award className="h-4 w-4" />
                  <span>{edu.score}</span>
                </div>
              </div>

              {edu.notes ? (
                <p className="mt-5 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                  {edu.notes}
                </p>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
