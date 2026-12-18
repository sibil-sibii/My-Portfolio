/**
 * Centralized asset paths for easy replacement without touching UI components.
 * Drop your actual files into the corresponding `public/` folders and update
 * filenames here only if they differ from the defaults below.
 */
export const PORTFOLIO_ASSETS = {
  profilePhoto: {
    /** Headshot stored at `public/images/profile.jpg` */
    src: '/images/profile.jpg',
    fallbackPlaceholder: '/images/profile-placeholder.svg',
    expectedFolder: 'public/images/profile.jpg',
  },
  resume: {
    /** Resume PDF stored at `public/resume/Sibil_Sivadasan_Resume.pdf` */
    src: '/resume/Sibil_Sivadasan_Resume.pdf',
    downloadFilename: 'Sibil_Sivadasan_Resume.pdf',
    expectedFolder: 'public/resume/Sibil_Sivadasan_Resume.pdf',
  },
  certificates: {
    /** Course completion certificate at `public/certificates/zoople-software-testing-course.jpg` */
    softwareTestingCourse: '/certificates/zoople-software-testing-course.jpg',
    softwareTestingCourseExpected:
      'public/certificates/zoople-software-testing-course.jpg',
    /** Internship certificate at `public/certificates/zoople-internship-certificate.jpg` */
    internshipCertificate: '/certificates/zoople-internship-certificate.jpg',
    internshipCertificateExpected:
      'public/certificates/zoople-internship-certificate.jpg',
  },
  projects: {
    obsAutomobiles: '/projects/obs-automobiles.png',
    sauceDemo: '/projects/sauce-demo.png',
    seleniumFramework: '/projects/automation-practice.png',
    orangeHrmPlaywright: '/projects/orangehrm-playwright.png',
  },
} as const;
