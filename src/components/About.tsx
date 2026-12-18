import { motion } from 'framer-motion';
import { CheckSquare, Code2, Globe, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const PILLAR_ICONS = [CheckSquare, Code2, Globe, Sparkles];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // ABOUT ME"
          title="Quality-First Mindset, Built for Real-World Teams"
          description="BCA graduate and software testing fresher focused on catching defects early, validating user journeys, and building dependable test automation."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-3xl p-7 shadow-lg sm:p-9 lg:col-span-7"
          >
            <p className="text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <span className="rounded-lg bg-blue-500/10 px-3 py-1.5 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                Manual &amp; Automation Testing
              </span>
              <span className="rounded-lg bg-purple-500/10 px-3 py-1.5 font-mono text-xs font-medium text-purple-600 dark:text-purple-400">
                Playwright &amp; Selenium
              </span>
              <span className="rounded-lg bg-slate-200/70 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:bg-navy-800 dark:text-slate-300">
                Ready to Learn &amp; Contribute
              </span>
            </div>
          </motion.div>

          {/* 4 Focus Pillars */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_CONTENT.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="glass-card group rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-glow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-600 ring-1 ring-blue-500/20 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
