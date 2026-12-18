import { PORTFOLIO_ASSETS } from '../config/assets';
import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Sibil Sivadasan',
  title: 'Software Tester | Junior QA Engineer',
  tagline:
    'Passionate about software quality, finding bugs, and delivering reliable user experiences.',
  location: 'Palakkad, Kerala, India',
  email: 'sibilsivadas4@gmail.com',
  github: 'https://github.com/sibil-sibii',
  linkedin: 'https://www.linkedin.com/in/sibil-sivadasan-a040a2407',
  instagram: 'https://www.instagram.com/s1biill/',
  availabilityLabel: 'Seeking Junior QA Engineer / Software Tester Roles',
} as const;

export const ABOUT_CONTENT = {
  lead: 'I am a Bachelor of Computer Applications (BCA) graduate and software testing fresher from Palakkad, Kerala, with formal training and internship experience in Manual Testing and Automation Testing at Zoople Technologies, Kochi.',
  paragraphs: [
    'My core interest lies in software quality assurance—analyzing requirements from an end-user perspective, designing clear test scenarios and test cases, and identifying defects early in the development lifecycle so teams can deliver reliable software.',
    'Alongside strong fundamentals in Manual Testing, SDLC/STLC, JIRA, and defect tracking, I have built and published hands-on automation projects on GitHub using Playwright with TypeScript and Selenium WebDriver with Java, applying Page Object Model (POM), TestNG, Maven, ExtentReports, and Object-Oriented Programming principles.',
    'I am eager to join a collaborative QA team as a Junior QA Engineer where I can contribute with thorough testing, apply modern AI-assisted and POM-based automation practices, and continue learning.',
  ],
  pillars: [
    {
      title: 'Manual Testing Fundamentals',
      description:
        'SRS analysis, test scenario and test case design, smoke, functional, UI testing, and structured defect documentation.',
    },
    {
      title: 'Automation & POM Architecture',
      description:
        'Public GitHub repositories using Playwright (TypeScript) and Selenium WebDriver (Java, TestNG, Maven, ExtentReports) with Page Object Model.',
    },
    {
      title: 'API & Performance Exposure',
      description:
        'Familiarity with API testing using Postman and performance testing fundamentals using Apache JMeter.',
    },
    {
      title: 'AI-Assisted QA & Collaboration',
      description:
        'Experience leveraging Antigravity, Claude AI, ChatGPT, and Gemini for AI-assisted test setup, alongside SQL, Git, and GitHub.',
    },
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'manual-testing',
    title: 'Manual Testing',
    subtitle: 'Requirements, test design, execution, and defect lifecycle',
    accent: 'blue',
    skills: [
      'Requirement Analysis',
      'Test Scenario Design',
      'Test Case Design and Execution',
      'Functional Testing',
      'Smoke Testing',
      'UI Testing',
      'Defect Life Cycle',
      'JIRA',
      'SDLC and STLC',
      'Agile Methodology',
    ],
  },
  {
    id: 'automation-testing',
    title: 'Automation Testing',
    subtitle: 'Web UI automation frameworks and structured code patterns',
    accent: 'purple',
    skills: [
      'Playwright',
      'TypeScript',
      'Selenium WebDriver',
      'Java',
      'TestNG',
      'Maven',
      'Page Object Model (POM)',
      'Object-Oriented Programming',
    ],
  },
  {
    id: 'api-performance',
    title: 'API and Performance Testing',
    subtitle: 'Endpoint verification and load/performance fundamentals',
    accent: 'indigo',
    skills: ['Postman', 'JMeter'],
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    subtitle: 'Modern AI-assisted productivity and test scaffolding',
    accent: 'cyan',
    skills: [
      'Antigravity',
      'Claude AI',
      'ChatGPT',
      'Gemini',
      'AI-assisted test generation',
    ],
  },
  {
    id: 'database-vcs',
    title: 'Database and Version Control',
    subtitle: 'Data verification and source code collaboration',
    accent: 'violet',
    skills: ['SQL', 'Git', 'GitHub'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'orangehrm-playwright',
    title: 'OrangeHRM Test Automation Framework',
    category: 'Automation Testing',
    shortDescription:
      'End-to-end web application test automation project for OrangeHRM built with Playwright, TypeScript, Page Object Model, and separated test locators/data.',
    technologies: ['TypeScript', 'Playwright', 'Antigravity', 'POM'],
    highlights: [
      'Structured page objects in pages/ covering Login, Admin, PIM, and Leave modules (loginPage.ts, adminPage.ts, pimPage.ts, leavePage.ts).',
      'Separated element locators and test inputs cleanly inside testData/test locators/ and testData.ts.',
      'Organized automated end-to-end spec suites in tests/ (login.spec.ts, admin.spec.ts, pim.spec.ts, leave.spec.ts) with extracted_test_plan.txt.',
      'Leveraged Antigravity for AI-assisted test generation and setup alongside Playwright auto-waiting and async execution.',
    ],
    githubUrl:
      'https://github.com/sibil-sibii/OrangeHRM-Playwright-Automation-Testing',
    repoName: 'OrangeHRM-Playwright-Automation-Testing',
    screenshotPath: PORTFOLIO_ASSETS.projects.orangeHrmPlaywright,
    illustrationVariant: 'playwright-orangehrm',
    scopeLabel: 'Playwright + TypeScript E2E',
  },
  {
    id: 'selenium-framework',
    title: 'Selenium POM Automation Framework – TestAutomationPractice',
    category: 'Automation Testing',
    shortDescription:
      'Java 17 + Maven + Selenium 4.25.0 + TestNG framework implementing Page Object Model with 27 test scenarios, Chrome & Firefox cross-browser execution, and ExtentReports HTML reporting.',
    technologies: [
      'Java',
      'Selenium WebDriver',
      'TestNG',
      'Maven',
      'ExtentReports',
      'POM',
    ],
    highlights: [
      'Built 9 Page Object classes (GUIElementsPage, WebTablesPage, AlertsPage, MouseHoverPage, DoubleClickPage, DragDropPage, NewTabPage, FileUploadPage, LinksLabelsPage) and matching TestNG test classes.',
      'Automated 27 test scenarios targeting testautomationpractice.blogspot.com including HTTP link auditing, dynamic locators, alerts, drag-and-drop, and multi-file uploads.',
      'Configured cross-browser execution across Google Chrome and Mozilla Firefox via testng.xml and config.properties.',
      'Integrated ExtentReports 5.1.2 (ReportListener & ExtentManager) to generate per-functionality HTML reports with automatic failure screenshots.',
    ],
    githubUrl:
      'https://github.com/sibil-sibii/Selenium-Java-Test-Automation-Framework',
    repoName: 'Selenium-Java-Test-Automation-Framework',
    screenshotPath: PORTFOLIO_ASSETS.projects.seleniumFramework,
    illustrationVariant: 'selenium-framework',
    scopeLabel: 'Java + Selenium + ExtentReports',
  },
  {
    id: 'playwright-practice',
    title: 'Playwright & TypeScript Web Automation',
    category: 'Automation Testing',
    shortDescription:
      'Comprehensive Playwright + TypeScript practice repository featuring 20+ modular page objects and spec files covering diverse browser and UI interactions.',
    technologies: ['TypeScript', 'Playwright', 'POM'],
    highlights: [
      'Implemented reusable page classes under pages/ for alerts, checkboxes & radio buttons, dropdowns, datepickers, iframes, and forms.',
      'Automated complex user interactions including drag-and-drop, sliders, element resizing, mouse hover, keyboard actions, scrolling, and flaky action handling.',
      'Validated file downloads, single/multiple file uploads, and multiple browser windows/tabs in dedicated spec suites under tests/.',
    ],
    githubUrl:
      'https://github.com/sibil-sibii/Playwright-TypeScript-Web-Automation',
    repoName: 'Playwright-TypeScript-Web-Automation',
    illustrationVariant: 'playwright-practice',
    scopeLabel: 'Playwright UI Interaction Suite',
  },
  {
    id: 'selenium-practice',
    title: 'Selenium & Java Automation Practice',
    category: 'Automation Testing',
    shortDescription:
      'Hands-on Selenium WebDriver practice project in Java with Maven, TestNG, ConfigReader utilities, and cross-browser Chrome & Edge test suites.',
    technologies: ['Java', 'Selenium WebDriver', 'TestNG', 'Maven', 'POM'],
    highlights: [
      'Built foundational POM architecture with Base_Class.java, ConfigReader.java, and dedicated page classes under src/test/java/pages/.',
      'Automated and validated GUI elements, alerts, double-click, drag-and-drop, file upload, links/labels, mouse hover, and new tab interactions.',
      'Configured CrossBrowser TestNG execution for Chrome and Microsoft Edge via testng.xml and properties configuration.',
    ],
    githubUrl:
      'https://github.com/sibil-sibii/Selenium-Java-Automation-Practice',
    repoName: 'Selenium-Java-Automation-Practice',
    illustrationVariant: 'selenium-practice',
    scopeLabel: 'Selenium + Java Practice',
  },
  {
    id: 'obs-automobiles',
    title: 'OBS Automobiles Application – Manual Testing',
    category: 'Manual Testing',
    shortDescription:
      'Comprehensive manual testing across Customer, Service Provider, and Admin workflows derived from the Software Requirements Specification.',
    technologies: ['Manual Testing'],
    highlights: [
      'Analysed the Software Requirements Specification (SRS).',
      'Designed test cases for Customer, Service Provider, and Admin modules.',
      'Executed Customer Login and Registration test cases.',
      'Performed Smoke, Functional, and UI Testing.',
    ],
    screenshotPath: PORTFOLIO_ASSETS.projects.obsAutomobiles,
    illustrationVariant: 'obs',
    scopeLabel: 'Multi-Role Web Application QA',
  },
  {
    id: 'sauce-demo',
    title: 'Sauce Demo (Swag Labs) – E-commerce Manual Testing',
    category: 'Manual Testing',
    shortDescription:
      'End-to-end manual testing of core e-commerce user journeys from authentication through cart management and checkout.',
    technologies: ['Manual Testing'],
    highlights: [
      'Analysed application requirements.',
      'Designed and executed test cases.',
      'Tested Login, Product Listing, Cart, and Checkout modules.',
      'Performed Functional, Performance, Usability, and Compatibility Testing.',
      'Identified and documented defects.',
    ],
    screenshotPath: PORTFOLIO_ASSETS.projects.sauceDemo,
    illustrationVariant: 'saucedemo',
    scopeLabel: 'E-commerce Flow Validation',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zoople-intern',
    role: 'Software Testing Intern',
    organization: 'Zoople Technologies Pvt Ltd',
    location: 'Kochi, Kerala',
    duration: '12 October 2026 – 12 November 2026',
    summary:
      'Completed a certified Software Testing internship at Zoople Technologies Pvt Ltd, Kochi (certificate issued 24 November 2026), gaining practical exposure to structured QA workflows across manual and automation testing.',
    highlights: [
      'Applied Software Testing Life Cycle (STLC) principles in practical training scenarios.',
      'Gained practical exposure to test case design, execution, and defect documentation.',
      'Practised both manual and automated web application testing techniques.',
    ],
    certificatePath: PORTFOLIO_ASSETS.certificates.internshipCertificate,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca-vlb',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'VLB Janakiammal College of Arts and Science',
    location: 'Coimbatore, Tamil Nadu',
    duration: '2023 – 2026',
    score: 'CGPA: 6.93 / 10',
    notes:
      'Built a strong foundation in programming, Object-Oriented Programming, databases (SQL), and software engineering concepts.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'zoople-course',
    title: 'Software Testing Course – Certificate of Completion',
    issuer: 'Zoople Technologies Pvt Ltd',
    location: 'Kochi, Kerala',
    duration: '08 June 2026 – 09 October 2026',
    courseLength: '4 Months',
    description:
      'Completed structured Software Testing training at Zoople Technologies (ISO 9001 Certified; Skilling Partner of NASSCOM IT-ITeS SSC & Skill India), covering manual testing methodologies, defect management, API & performance testing tools, and test automation.',
    certificatePath: PORTFOLIO_ASSETS.certificates.softwareTestingCourse,
  },
  {
    id: 'zoople-internship-cert',
    title: 'Software Testing Internship Certificate',
    issuer: 'Zoople Technologies Pvt Ltd',
    location: 'Kochi, Kerala',
    duration: '12 October 2026 – 12 November 2026',
    courseLength: '1 Month Internship',
    description:
      'Official internship completion certificate issued on 24 November 2026 for completing Software Testing internship training at Zoople Technologies Pvt Ltd, Vyttila, Kochi.',
    certificatePath: PORTFOLIO_ASSETS.certificates.internshipCertificate,
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
] as const;
