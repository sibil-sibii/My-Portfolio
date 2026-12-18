import {
  CarFront,
  Code2,
  FolderGit2,
  Layers,
  ShoppingBag,
  Terminal,
} from 'lucide-react';
import { useAssetExists } from '../hooks/useAssetExists';
import { ProjectItem } from '../types/portfolio';

interface ProjectIllustrationProps {
  project: ProjectItem;
}

/**
 * Displays a real project screenshot if uploaded to `public/projects/`.
 * Otherwise renders a factual GitHub repository architecture overview
 * (when `githubUrl` is present) or a conceptual manual QA flow diagram.
 */
export function ProjectIllustration({ project }: ProjectIllustrationProps) {
  const screenshotStatus = useAssetExists(project.screenshotPath);

  if (screenshotStatus === 'available' && project.screenshotPath) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 dark:border-slate-800">
        <img
          src={project.screenshotPath}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const isGitHubBacked = Boolean(project.githubUrl);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-navy-900 via-navy-950 to-slate-950 p-4 dark:border-slate-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-qa-grid bg-grid-pattern opacity-70"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-300">
          {isGitHubBacked ? 'GitHub Repository Architecture' : 'Conceptual QA Flow'}
        </span>
        <span className="rounded-full border border-slate-700/80 bg-navy-950/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
          {isGitHubBacked ? 'Verified Repo' : 'Manual QA'}
        </span>
      </div>

      <div className="relative z-10 mt-3 flex h-[calc(100%-2.25rem)] items-center justify-center">
        {project.illustrationVariant === 'playwright-orangehrm' && (
          <OrangeHrmIllustration />
        )}
        {project.illustrationVariant === 'selenium-framework' && (
          <SeleniumFrameworkIllustration />
        )}
        {project.illustrationVariant === 'playwright-practice' && (
          <PlaywrightPracticeIllustration />
        )}
        {project.illustrationVariant === 'selenium-practice' && (
          <SeleniumPracticeIllustration />
        )}
        {project.illustrationVariant === 'obs' && <ObsIllustration />}
        {project.illustrationVariant === 'saucedemo' && <SauceDemoIllustration />}
      </div>
    </div>
  );
}

function OrangeHrmIllustration() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-purple-500/30 bg-navy-950/95 p-3 font-mono text-[10px]">
      <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 text-slate-400">
        <span className="flex items-center gap-1.5 text-purple-300">
          <Terminal className="h-3.5 w-3.5" />
          OrangeHRM-Playwright
        </span>
        <span className="text-blue-300">TS + POM</span>
      </div>
      <div className="space-y-1 text-slate-300">
        <p className="text-blue-300">├── pages/ (login, admin, pim, leave)</p>
        <p className="text-purple-300">├── testData/test locators/</p>
        <p className="text-slate-200">├── tests/ (4 E2E *.spec.ts suites)</p>
        <p className="text-slate-400">└── playwright.config.ts</p>
      </div>
    </div>
  );
}

function SeleniumFrameworkIllustration() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-blue-500/30 bg-navy-950/95 p-3 font-mono text-[10px]">
      <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 text-slate-400">
        <span className="flex items-center gap-1.5 text-blue-300">
          <Code2 className="h-3.5 w-3.5" />
          Selenium-Java-Framework
        </span>
        <span className="text-emerald-300">27 Tests</span>
      </div>
      <div className="space-y-1 text-slate-300">
        <p className="text-blue-300">├── base/Base_page.java (Chrome/Firefox)</p>
        <p className="text-purple-300">├── pages/ (9 POM Page Classes)</p>
        <p className="text-slate-200">├── tests/ (9 TestNG Suites)</p>
        <p className="text-slate-400">└── utils/ (ExtentReports + Screenshots)</p>
      </div>
    </div>
  );
}

function PlaywrightPracticeIllustration() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-sky-500/30 bg-navy-950/95 p-3 font-mono text-[10px]">
      <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 text-slate-400">
        <span className="flex items-center gap-1.5 text-sky-300">
          <FolderGit2 className="h-3.5 w-3.5" />
          Playwright-TS-Automation
        </span>
        <span className="text-purple-300">20+ Specs</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 pt-1 text-center text-[9px]">
        {[
          'Alerts & Frames',
          'Drag & Sliders',
          'File Upload/DL',
          'Multi-Window',
          'Datepicker',
          'Flaky Actions',
        ].map((mod) => (
          <span
            key={mod}
            className="rounded-md border border-slate-800 bg-navy-900/90 px-1.5 py-1 text-slate-300"
          >
            {mod}
          </span>
        ))}
      </div>
    </div>
  );
}

function SeleniumPracticeIllustration() {
  return (
    <div className="w-full max-w-[310px] rounded-xl border border-indigo-500/30 bg-navy-950/95 p-3 font-mono text-[10px]">
      <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5 text-slate-400">
        <span className="flex items-center gap-1.5 text-indigo-300">
          <Layers className="h-3.5 w-3.5" />
          Selenium-Java-Practice
        </span>
        <span className="text-blue-300">Maven + TestNG</span>
      </div>
      <div className="space-y-1 text-slate-300">
        <p className="text-blue-300">├── base/Base_Class.java</p>
        <p className="text-purple-300">├── pages/ (8 UI Page Objects)</p>
        <p className="text-slate-200">├── tests/ (Chrome &amp; Edge Suites)</p>
        <p className="text-slate-400">└── utilities/ConfigReader.java</p>
      </div>
    </div>
  );
}

function ObsIllustration() {
  return (
    <div className="w-full max-w-[300px] space-y-2.5">
      <div className="flex items-center justify-between rounded-xl border border-blue-500/30 bg-navy-900/90 px-3 py-2">
        <div className="flex items-center gap-2">
          <CarFront className="h-4 w-4 text-blue-400" />
          <span className="font-mono text-[11px] font-semibold text-slate-200">
            SRS -&gt; Module Test Matrix
          </span>
        </div>
        <span className="h-2 w-2 rounded-full bg-blue-400" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {['Customer', 'Service Provider', 'Admin'].map((role) => (
          <div
            key={role}
            className="rounded-lg border border-slate-700/80 bg-navy-950/90 p-2 text-center"
          >
            <div className="mx-auto mb-1.5 h-1.5 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
            <span className="block text-[10px] font-medium text-slate-300">{role}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 font-mono text-[10px] text-slate-400">
        <span className="rounded bg-slate-800/80 px-2 py-0.5">Smoke</span>
        <span className="rounded bg-slate-800/80 px-2 py-0.5">Functional</span>
        <span className="rounded bg-slate-800/80 px-2 py-0.5">UI Testing</span>
      </div>
    </div>
  );
}

function SauceDemoIllustration() {
  return (
    <div className="w-full max-w-[300px] space-y-2.5">
      <div className="flex items-center justify-between rounded-xl border border-purple-500/30 bg-navy-900/90 px-3 py-2">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-purple-400" />
          <span className="font-mono text-[11px] font-semibold text-slate-200">
            E-Commerce QA Flow
          </span>
        </div>
        <span className="font-mono text-[10px] text-purple-300">Swag Labs</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {['Login', 'Catalog', 'Cart', 'Checkout'].map((step, i) => (
          <div
            key={step}
            className="rounded-lg border border-slate-700/80 bg-navy-950/90 px-1.5 py-2 text-center"
          >
            <span className="block font-mono text-[9px] text-blue-400">0{i + 1}</span>
            <span className="mt-0.5 block text-[10px] font-medium text-slate-200">{step}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px] text-slate-400">
        <span className="rounded bg-slate-800/80 px-2 py-0.5">Functional</span>
        <span className="rounded bg-slate-800/80 px-2 py-0.5">Usability</span>
        <span className="rounded bg-slate-800/80 px-2 py-0.5">Compatibility</span>
      </div>
    </div>
  );
}
