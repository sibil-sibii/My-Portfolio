import { motion } from 'framer-motion';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../config/assets';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useAssetExists } from '../hooks/useAssetExists';

export function Hero() {
  const photoStatus = useAssetExists(PORTFOLIO_ASSETS.profilePhoto.src);
  const resumeStatus = useAssetExists(PORTFOLIO_ASSETS.resume.src);

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Ambient Grid & Gradient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-qa-grid-light bg-grid-pattern dark:bg-qa-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl dark:bg-blue-600/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[15%] h-80 w-80 rounded-full bg-purple-500/15 blur-3xl dark:bg-purple-600/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PERSONAL_INFO.availabilityLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-navy-900/70 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-blue-500" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="text-gradient">{PERSONAL_INFO.name}</span>
            </h1>

            <p className="mt-4 font-mono text-base font-semibold text-blue-600 dark:text-blue-400 sm:text-lg">
              {PERSONAL_INFO.title}
            </p>

            <blockquote className="mt-5 max-w-2xl border-l-2 border-purple-500/60 pl-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </blockquote>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {resumeStatus === 'available' ? (
                <a
                  href={PORTFOLIO_ASSETS.resume.src}
                  download={PORTFOLIO_ASSETS.resume.downloadFilename}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              )}

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-5 py-3 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:bg-slate-200/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-navy-800/70 dark:text-slate-200 dark:hover:bg-navy-800"
              >
                <Mail className="h-4 w-4 text-purple-500" />
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Profiles
              </span>
              <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sibil Sivadasan on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sibil Sivadasan on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-blue-400/50 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send email to Sibil Sivadasan"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-purple-500/50 hover:text-purple-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-purple-400/50 dark:hover:text-purple-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photo Placeholder + QA Focus Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              {/* Glow ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-600/30 via-indigo-500/20 to-purple-600/30 blur-xl"
              />

              <div className="glass-card relative overflow-hidden rounded-3xl p-5 shadow-2xl">
                {/* Profile Photo or Placeholder */}
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-navy-950">
                  {photoStatus === 'available' ? (
                    <img
                      src={PORTFOLIO_ASSETS.profilePhoto.src}
                      alt={`${PERSONAL_INFO.name} - ${PERSONAL_INFO.title}`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <img
                        src={PORTFOLIO_ASSETS.profilePhoto.fallbackPlaceholder}
                        alt="Professional profile photo placeholder"
                        className="h-full w-full rounded-xl object-cover opacity-90"
                      />
                      <div className="absolute inset-x-4 bottom-4 rounded-xl border border-slate-700/70 bg-navy-950/90 px-3.5 py-2.5 text-left backdrop-blur-md">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                          <Camera className="h-3.5 w-3.5 text-blue-400" />
                          <span>Profile Photo Placeholder</span>
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                          Add photo at {PORTFOLIO_ASSETS.profilePhoto.expectedFolder}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Compact QA Spec Footer inside Card */}
                <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800/80 dark:bg-navy-950/80">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                      <Terminal className="h-3.5 w-3.5" />
                      qa.profile.config
                    </span>
                    <span>BCA &apos;26</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                      <span>Manual Testing</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-purple-500" />
                      <span>Playwright &amp; TS</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-500" />
                      <span>Selenium &amp; Java</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-purple-500" />
                      <span>Postman &amp; JMeter</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
