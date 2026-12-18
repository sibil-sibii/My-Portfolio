import { motion } from 'framer-motion';
import {
  Bot,
  ClipboardCheck,
  Cpu,
  Database,
  Gauge,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillCategory } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, typeof ClipboardCheck> = {
  'manual-testing': ClipboardCheck,
  'automation-testing': Cpu,
  'api-performance': Gauge,
  'ai-tools': Bot,
  'database-vcs': Database,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { iconBg: string; borderHover: string; tagHover: string }
> = {
  blue: {
    iconBg: 'bg-blue-500/15 text-blue-600 ring-blue-500/25 dark:text-blue-400',
    borderHover: 'hover:border-blue-500/40',
    tagHover: 'hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-300',
  },
  purple: {
    iconBg: 'bg-purple-500/15 text-purple-600 ring-purple-500/25 dark:text-purple-400',
    borderHover: 'hover:border-purple-500/40',
    tagHover: 'hover:border-purple-500/40 hover:text-purple-600 dark:hover:text-purple-300',
  },
  indigo: {
    iconBg: 'bg-indigo-500/15 text-indigo-600 ring-indigo-500/25 dark:text-indigo-400',
    borderHover: 'hover:border-indigo-500/40',
    tagHover: 'hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-indigo-300',
  },
  cyan: {
    iconBg: 'bg-sky-500/15 text-sky-600 ring-sky-500/25 dark:text-sky-400',
    borderHover: 'hover:border-sky-500/40',
    tagHover: 'hover:border-sky-500/40 hover:text-sky-600 dark:hover:text-sky-300',
  },
  violet: {
    iconBg: 'bg-violet-500/15 text-violet-600 ring-violet-500/25 dark:text-violet-400',
    borderHover: 'hover:border-violet-500/40',
    tagHover: 'hover:border-violet-500/40 hover:text-violet-600 dark:hover:text-violet-300',
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/35 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // TECHNICAL SKILLS"
          title="QA &amp; Testing Toolkit"
          description="Structured capabilities spanning manual testing methodologies, UI test automation frameworks, API and performance testing, AI-assisted workflows, and version control."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? ClipboardCheck;
            const styles = ACCENT_STYLES[category.accent];
            const spanClass =
              index === 0 || index === 1 ? 'lg:col-span-1' : '';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`glass-card flex flex-col rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${styles.borderHover} ${spanClass}`}
              >
                <div className="mb-5 flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${styles.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={category.title}>
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <span
                        className={`inline-block rounded-xl border border-slate-200/90 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors dark:border-slate-800 dark:bg-navy-950/75 dark:text-slate-300 ${styles.tagHover}`}
                      >
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
