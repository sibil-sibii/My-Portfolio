import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  Calendar,
  Clock,
  Download,
  Eye,
  FileBadge,
  MapPin,
  X,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useAssetExists } from '../hooks/useAssetExists';
import { CertificationItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

function isPdfPath(path?: string): boolean {
  return Boolean(path && path.toLowerCase().endsWith('.pdf'));
}

export function Certifications() {
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      className="relative border-y border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/35 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // CERTIFICATIONS"
          title="Training &amp; Certifications"
          description="Official software testing course completion and internship certificates from Zoople Technologies Pvt Ltd, Kochi."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={index}
              onPreview={() => setPreviewCert(cert)}
            />
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {previewCert && previewCert.certificatePath ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative flex max-h-[90vh] w-full max-w-3xl flex-col rounded-3xl p-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="text-base font-bold text-slate-900 dark:text-white sm:text-lg"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {previewCert.issuer} • {previewCert.duration}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={previewCert.certificatePath}
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-navy-950">
                {isPdfPath(previewCert.certificatePath) ? (
                  <iframe
                    title={`${previewCert.title} Certificate Preview`}
                    src={previewCert.certificatePath}
                    className="h-[72vh] w-full bg-white"
                  />
                ) : (
                  <img
                    src={previewCert.certificatePath}
                    alt={`${previewCert.title} - ${previewCert.issuer}`}
                    className="mx-auto max-h-[74vh] w-auto object-contain"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

interface CertificationCardProps {
  cert: CertificationItem;
  index: number;
  onPreview: () => void;
}

function CertificationCard({ cert, index, onPreview }: CertificationCardProps) {
  const certStatus = useAssetExists(cert.certificatePath);
  const isAvailable = certStatus === 'available' && Boolean(cert.certificatePath);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="glass-card flex flex-col justify-between rounded-3xl p-6 transition-all duration-200 hover:border-blue-500/40 hover:shadow-glow sm:p-7"
    >
      <div>
        {/* Certificate Preview Frame */}
        <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-navy-950">
          {isAvailable && cert.certificatePath ? (
            isPdfPath(cert.certificatePath) ? (
              <iframe
                title={`${cert.title} preview`}
                src={cert.certificatePath}
                className="h-56 w-full bg-white"
              />
            ) : (
              <button
                type="button"
                onClick={onPreview}
                aria-label={`Inspect ${cert.title}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <img
                  src={cert.certificatePath}
                  alt={`${cert.title} issued by ${cert.issuer}`}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                  <Eye className="h-3 w-3 text-blue-400" />
                  Click to enlarge
                </span>
              </button>
            )
          ) : (
            <div className="flex aspect-[16/10] flex-col items-center justify-center p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                <FileBadge className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                Certificate Placeholder
              </p>
            </div>
          )}
        </div>

        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/15 to-purple-600/15 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400">
            <BadgeCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {cert.title}
            </h3>
            <p className="mt-0.5 text-sm font-semibold text-blue-600 dark:text-blue-400">
              {cert.issuer}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 dark:border-slate-700 dark:bg-navy-950">
            <Calendar className="h-3.5 w-3.5 text-blue-500" />
            {cert.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 dark:border-slate-700 dark:bg-navy-950">
            <Clock className="h-3.5 w-3.5 text-purple-500" />
            {cert.courseLength}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 dark:border-slate-700 dark:bg-navy-950">
            <MapPin className="h-3.5 w-3.5 text-blue-500" />
            {cert.location}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {cert.description}
        </p>
      </div>

      {isAvailable && cert.certificatePath ? (
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
          <button
            type="button"
            onClick={onPreview}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all hover:brightness-110"
          >
            <Eye className="h-3.5 w-3.5" />
            View Certificate
          </button>
          <a
            href={cert.certificatePath}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </a>
        </div>
      ) : null}
    </motion.article>
  );
}
