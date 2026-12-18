import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'error'; message: string; mailtoHref: string };

const DEFAULT_FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const customEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const activeEndpoint = customEndpoint || DEFAULT_FORMSUBMIT_ENDPOINT;
  const isUsingFormSubmit = !customEndpoint;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
  };

  const buildMailtoHref = () => {
    const mailtoSubject = encodeURIComponent(values.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Hi Sibil,\n\nName: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mailtoHref = buildMailtoHref();
    setSubmitState({ status: 'submitting' });

    try {
      const payload = isUsingFormSubmit
        ? {
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
            _subject: `Portfolio Contact: ${values.subject.trim()}`,
            _replyto: values.email.trim(),
            _template: 'table',
            _honey: honeypot,
          }
        : {
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          };

      const response = await fetch(activeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;

      if (!response.ok || data?.success === false || data?.success === 'false') {
        throw new Error(
          data?.message || 'Unable to send message right now. Please try email directly.'
        );
      }

      setSubmitState({
        status: 'sent',
        message:
          data?.message && isUsingFormSubmit
            ? `Message submitted to ${PERSONAL_INFO.email}. (${data.message})`
            : `Thank you! Your message has been sent to ${PERSONAL_INFO.email}.`,
      });
      setValues(INITIAL_VALUES);
      setHoneypot('');
      setErrors({});
    } catch (err) {
      setSubmitState({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit the form right now. Please email directly.',
        mailtoHref,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-200/70 bg-slate-100/60 py-20 dark:border-slate-800/70 dark:bg-navy-900/35 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 // CONTACT"
          title="Let's Connect"
          description="I'm actively looking for opportunities as a Junior QA Engineer. Feel free to contact me for job opportunities, collaborations, or professional discussions."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="mt-0.5 block break-all text-sm font-semibold text-slate-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-300"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card rounded-2xl p-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Social &amp; Developer Profiles
              </p>
              <div className="mt-4 space-y-2.5">
                <SocialLinkRow
                  href={PERSONAL_INFO.linkedin}
                  label="LinkedIn"
                  subtitle="sibil-sivadasan-a040a2407"
                  icon={<Linkedin className="h-4 w-4 text-blue-500" />}
                />
                <SocialLinkRow
                  href={PERSONAL_INFO.github}
                  label="GitHub"
                  subtitle="github.com/sibil-sibii"
                  icon={<Github className="h-4 w-4 text-slate-700 dark:text-slate-200" />}
                />
                <SocialLinkRow
                  href={PERSONAL_INFO.instagram}
                  label="Instagram"
                  subtitle="@s1biill"
                  icon={<Instagram className="h-4 w-4 text-purple-500" />}
                />
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-3xl p-6 shadow-xl sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Spam honeypot for FormSubmit */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-navy-950/90 dark:text-white dark:placeholder-slate-500 ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800'
                    }`}
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-navy-950/90 dark:text-white dark:placeholder-slate-500 ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/30'
                        : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800'
                    }`}
                  />
                  {errors.email ? (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Junior QA Engineer Opportunity"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-navy-950/90 dark:text-white dark:placeholder-slate-500 ${
                    errors.subject
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800'
                  }`}
                />
                {errors.subject ? (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-500">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Share details about the QA role, team, or discussion..."
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-navy-950/90 dark:text-white dark:placeholder-slate-500 ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/30'
                      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-800'
                  }`}
                />
                {errors.message ? (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Submission Status Banners */}
              {submitState.status === 'sent' ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-800 dark:text-emerald-200"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <p>{submitState.message}</p>
                </div>
              ) : null}

              {submitState.status === 'error' ? (
                <div
                  role="alert"
                  className="space-y-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-700 dark:text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <p>{submitState.message}</p>
                  </div>
                  <a
                    href={submitState.mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send via Email App ({PERSONAL_INFO.email})
                  </a>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface SocialLinkRowProps {
  href: string;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}

function SocialLinkRow({ href, label, subtitle, icon }: SocialLinkRowProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 transition-all hover:border-blue-500/40 hover:bg-white dark:border-slate-800 dark:bg-navy-950/70 dark:hover:border-blue-500/40 dark:hover:bg-navy-950"
    >
      <div className="flex items-center gap-3">
        {icon}
        <div>
          <span className="block text-xs font-bold text-slate-900 dark:text-white">
            {label}
          </span>
          <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {subtitle}
          </span>
        </div>
      </div>
      <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
    </a>
  );
}
