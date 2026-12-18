import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ExternalLink, MapPin } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../config/assets';
import { EXPERIENCES } from '../data/portfolioData';
import { useAssetExists } from '../hooks/useAssetExists';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const internshipCertStatus = useAssetExists(
    PORTFOLIO_ASSETS.certificates.internshipCertificate
  );

  return (
    <section
      id="experience"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/35 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // EXPERIENCE"
          title="Internship Experience"
          description="Practical software testing exposure gained in a structured training and internship environment."
        />

        <div className="relative space-y-6 before:absolute before:left-5 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-px before:bg-gradient-to-b before:from-blue-500/60 before:to-purple-500/20 sm:before:block">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative sm:pl-14"
            >
              {/* Timeline Marker */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-blue-500 bg-white dark:bg-navy-950 sm:flex"
              >
                <span className="h-2 w-2 rounded-full bg-blue-500" />
              </div>

              <div className="glass-card rounded-3xl p-6 transition-all duration-200 hover:border-blue-500/40 hover:shadow-glow sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400">
                      <Briefcase className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-blue-600 dark:text-blue-400">
                        {exp.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-navy-950">
                      <Calendar className="h-3.5 w-3.5 text-purple-500" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-navy-950">
                      <MapPin className="h-3.5 w-3.5 text-blue-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {internshipCertStatus === 'available' && exp.certificatePath ? (
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                    <a
                      href={exp.certificatePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-500/20 dark:text-blue-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View Internship Certificate
                    </a>
                    <a
                      href="#certifications"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200"
                    >
                      Jump to Certificates
                    </a>
                  </div>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
