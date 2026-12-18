import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
} from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../config/assets';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useAssetExists } from '../hooks/useAssetExists';
import { SectionHeader } from './SectionHeader';

export function ResumeSection() {
  const resumeStatus = useAssetExists(PORTFOLIO_ASSETS.resume.src);
  const isAvailable = resumeStatus === 'available';

  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 // RESUME"
          title="Curriculum Vitae"
          description="Download my latest resume PDF or review the summary below. The resume file can be updated in public/resume/ without modifying website code."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.45 }}
          className="glass-card overflow-hidden rounded-3xl p-6 shadow-xl sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Info + CTA */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-xl bg-blue-500/10 px-3 py-1.5 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                <FileText className="h-4 w-4" />
                <span>{PORTFOLIO_ASSETS.resume.downloadFilename}</span>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.name} — Resume
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Summarizes my BCA qualification, Zoople Technologies internship &amp; 5-month software testing training, manual testing expertise, and Playwright &amp; Selenium automation projects.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500" />
                  <span>Manual Testing: SRS Analysis, Test Cases, JIRA, STLC</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-500" />
                  <span>Automation: Playwright (TypeScript) &amp; Selenium WebDriver (Java)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500" />
                  <span>API, Performance &amp; Tools: Postman, JMeter, SQL, Git/GitHub</span>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {isAvailable ? (
                  <>
                    <a
                      href={PORTFOLIO_ASSETS.resume.src}
                      download={PORTFOLIO_ASSETS.resume.downloadFilename}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume (PDF)
                    </a>
                    <a
                      href={PORTFOLIO_ASSETS.resume.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100 dark:hover:text-blue-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Open in New Tab
                    </a>
                  </>
                ) : (
                  <div className="w-full rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                    <div className="flex items-center gap-2 font-semibold">
                      <FolderOpen className="h-4 w-4 shrink-0" />
                      <span>Resume PDF Pending Upload</span>
                    </div>
                    <p className="mt-1.5">
                      Add your resume file at{' '}
                      <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono dark:bg-white/10">
                        {PORTFOLIO_ASSETS.resume.expectedFolder}
                      </code>{' '}
                      and the Download &amp; Preview buttons will activate automatically—no code changes required.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Preview Frame */}
            <div className="lg:col-span-6">
              {isAvailable ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-inner dark:border-slate-800 dark:bg-navy-950">
                  <iframe
                    title="Sibil Sivadasan Resume Preview"
                    src={PORTFOLIO_ASSETS.resume.src}
                    className="h-[360px] w-full"
                  />
                </div>
              ) : (
                <div className="flex h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center dark:border-slate-700 dark:bg-navy-950/70">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-purple-500/15 text-blue-500">
                    <FileText className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    Resume PDF Preview Area
                  </p>
                  <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Once <code className="font-mono">{PORTFOLIO_ASSETS.resume.downloadFilename}</code> is placed in{' '}
                    <code className="font-mono">public/resume/</code>, recruiters can preview and download your actual PDF directly here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
