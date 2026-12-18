import { useEffect, useState } from 'react';
import { ArrowUp, Github, Instagram, Linkedin, Mail, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-navy-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/20">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {PERSONAL_INFO.name}
              </p>
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {PERSONAL_INFO.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <FooterIconLink
              href={PERSONAL_INFO.github}
              label="GitHub"
              icon={<Github className="h-4 w-4" />}
              external
            />
            <FooterIconLink
              href={PERSONAL_INFO.linkedin}
              label="LinkedIn"
              icon={<Linkedin className="h-4 w-4" />}
              external
            />
            <FooterIconLink
              href={PERSONAL_INFO.instagram}
              label="Instagram"
              icon={<Instagram className="h-4 w-4" />}
              external
            />
            <FooterIconLink
              href={`mailto:${PERSONAL_INFO.email}`}
              label="Email"
              icon={<Mail className="h-4 w-4" />}
            />
          </div>

          <div className="flex flex-col items-center gap-2 sm:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to Top
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top button */}
      {showFloatingTop ? (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      ) : null}
    </>
  );
}

interface FooterIconLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}

function FooterIconLink({ href, label, icon, external }: FooterIconLinkProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-blue-400"
    >
      {icon}
    </a>
  );
}
