import profilePhoto from '../assets/images/neetu-bala.jpg';

export interface EducationItem {
  id: string;
  degree: string;
  shortLabel?: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  highlights?: string[];
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: 'books' | 'catalog' | 'readers' | 'digital';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  affiliation?: string;
  location: string;
  period: string;
  employmentType?: string;
  summary: string;
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    monogram: string;
    roleLabel: string;
    title: string;
    headline: string;
    heroDescription: string;
    photo: string;
    photoAlt: string;
    location: string;
  };
  resume: {
    /**
     * Place your PDF at `public/resume.pdf` and set `available: true`
     * to enable the direct download button.
     */
    available: boolean;
    path: string;
    downloadFilename: string;
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    focusAreas: {
      title: string;
      detail: string;
    }[];
  };
  education: {
    label: string;
    heading: string;
    subtitle: string;
    items: EducationItem[];
  };
  skills: {
    label: string;
    heading: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  experience: {
    label: string;
    heading: string;
    subtitle: string;
    items: ExperienceItem[];
  };
  achievements: {
    label: string;
    heading: string;
    subtitle: string;
    items: AchievementItem[];
  };
  contact: {
    label: string;
    heading: string;
    description: string;
    /**
     * Replace null values with Neetu Bala's actual email, phone, and LinkedIn URL.
     * Any null field will display a clean placeholder notice instead of a broken link.
     */
    email: string | null;
    phone: string | null;
    linkedin: string | null;
    location: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Neetu Bala',
    monogram: 'NB',
    roleLabel: 'LIBRARY PROFESSIONAL',
    title: 'Librarian & Library Professional',
    headline: 'Organizing Knowledge. Inspiring Readers.',
    heroDescription:
      'A dedicated Library and Information Science graduate (B.Lib.I.Sc., First Division) and M.A. Economics postgraduate with over three years of school library department experience, committed to maintaining accessible, well-organized collections for students and educators.',
    photo: profilePhoto,
    photoAlt: 'Portrait of Neetu Bala, Library Professional',
    location: 'Sirsa, Haryana, India',
  },
  resume: {
    available: false,
    path: `${import.meta.env.BASE_URL}resume.pdf`,
    downloadFilename: 'Neetu-Bala-Resume.pdf',
  },
  about: {
    label: '01 — ABOUT ME',
    heading: 'A little about me',
    paragraphs: [
      'I am Neetu Bala, a qualified Library and Information Science professional based in Sirsa, Haryana. I hold a Bachelor of Library and Information Science (B.Lib.I.Sc.) from Indira Gandhi National Open University (IGNOU) with First Division, alongside a Master of Arts in Economics from Chaudhary Devi Lal University, Sirsa.',
      'Between 2016 and 2019, I served in the Library Department as a Restorer at Arya Public Madhyamik Vidyalaya, Sherda, where I developed hands-on familiarity with school library operations, book care, and supporting day-to-day student and faculty reading needs.',
      'My academic training in information organization, document processing, and ICT in libraries—combined with strong analytical foundations from Economics—equips me to manage collections methodically and foster welcoming, resource-rich learning environments.',
    ],
    focusAreas: [
      {
        title: 'Collection Care & Order',
        detail: 'Preserving books, maintaining shelf accuracy, and keeping library records systematic.',
      },
      {
        title: 'Information Organization',
        detail: 'Trained in document processing, classification principles, and bibliographic organization.',
      },
      {
        title: 'Student & Faculty Support',
        detail: 'Helping readers locate relevant resources and encouraging consistent reading habits.',
      },
    ],
  },
  education: {
    label: '02 — EDUCATION',
    heading: 'Academic Background',
    subtitle: 'Formal qualifications in Library & Information Science, Economics, and Humanities.',
    items: [
      {
        id: 'blis',
        degree: 'Bachelor of Library and Information Science (B.Lib.I.Sc.)',
        shortLabel: 'Library Science',
        institution: 'Indira Gandhi National Open University (IGNOU)',
        location: 'New Delhi',
        period: '2017 – 2018 (Result: April 2019)',
        score: '65.00% — First Division',
        featured: true,
        highlights: [
          'Organising and Managing Information',
          'Document Processing: Practice',
          'Management of Library and Information Centre',
          'Information Sources, Products & Services',
          'ICT Fundamentals & ICT in Libraries',
        ],
      },
      {
        id: 'ma-economics',
        degree: 'Master of Arts (M.A.) in Economics',
        shortLabel: 'Post-Graduation',
        institution: 'Chaudhary Devi Lal University (Govt. National College)',
        location: 'Sirsa, Haryana',
        period: '2017 – May 2019',
        score: '7.78 CGPA (10-Point Scale)',
        highlights: [
          'Research Methodology & Quantitative Techniques',
          'Computer Applications in Economics (I & II)',
          'Statistical Methods & Public Economics',
        ],
      },
      {
        id: 'ba',
        degree: 'Bachelor of Arts (B.A.)',
        shortLabel: 'Graduation',
        institution: 'Chaudhary Devi Lal University (Sirsa)',
        location: 'Sirsa, Haryana',
        period: '2013 – May 2016',
        score: '67.83% (1628 / 2400)',
        highlights: ['Economics', 'Geography', 'English', 'Hindi Compulsory', 'Computer Awareness'],
      },
      {
        id: 'senior-secondary',
        degree: 'Senior Secondary Certificate Examination (12th)',
        institution: 'Board of School Education Haryana (Govt. Sr. Sec. School, Jamal)',
        location: 'Sirsa, Haryana',
        period: 'March 2013',
        score: '7.80 GPA (390 / 500)',
      },
      {
        id: 'secondary',
        degree: 'Secondary Examination (10th)',
        institution: 'Board of School Education Haryana (Govt. Girls High School, Jamal)',
        location: 'Sirsa, Haryana',
        period: 'March 2011',
        score: '6.40 GPA',
      },
    ],
  },
  skills: {
    label: '03 — EXPERTISE',
    heading: 'Skills that support knowledge',
    subtitle: 'Core competencies grounded in B.Lib.I.Sc. coursework and practical library department service.',
    groups: [
      {
        id: 'library-management',
        title: 'Library Management',
        icon: 'books',
        items: [
          'Library organization & shelf arrangement',
          'Book restoration & physical collection care',
          'Stock maintenance & record keeping',
          'Library centre administration',
        ],
      },
      {
        id: 'cataloguing',
        title: 'Cataloguing & Classification',
        icon: 'catalog',
        items: [
          'Document processing (practice)',
          'Organising & managing information',
          'Information sources & bibliographic organization',
          'Systematic resource indexing',
        ],
      },
      {
        id: 'reader-services',
        title: 'Reader & Reference Services',
        icon: 'readers',
        items: [
          'Reference & information services',
          'Student & faculty reading assistance',
          'Information products & user guidance',
          'Clear academic communication (Hindi & English)',
        ],
      },
      {
        id: 'digital-skills',
        title: 'ICT & Digital Foundations',
        icon: 'digital',
        items: [
          'ICT in libraries & digital fundamentals',
          'Computer applications & office productivity',
          'Structured data & record management',
          'Research methodology & information retrieval',
        ],
      },
    ],
  },
  experience: {
    label: '04 — EXPERIENCE',
    heading: 'Professional Journey',
    subtitle: 'Verified institutional experience in school library operations.',
    items: [
      {
        id: 'arya-public-school',
        role: 'Restorer (Library Department)',
        organization: 'Arya Public Madhyamik Vidyalaya, Sherda',
        affiliation: 'Arya Public Siksha Samiti',
        location: 'Bhadra, Dist. Hanumangarh, Rajasthan',
        period: 'August 2016 – September 2019',
        employmentType: 'DC Rate • 3 Years 1 Month',
        summary:
          'Served in the Library Department for over three years, maintaining orderly library collections and supporting daily school library operations.',
        // Editable responsibilities — update to reflect specific day-to-day duties as desired
        responsibilities: [
          'Maintained physical condition of books, periodicals, and academic reference materials in the Library Department.',
          'Assisted with systematic shelving, shelf-reading, and orderly arrangement of the school collection.',
          'Supported students and teachers in locating curriculum books and reading resources.',
          'Assisted in keeping departmental library records accurate and up to date.',
        ],
      },
    ],
  },
  achievements: {
    label: '05 — ACHIEVEMENTS',
    heading: 'Academic & Co-Curricular Honours',
    subtitle: 'Verified academic distinctions and community service credentials.',
    items: [
      {
        id: 'blis-first-div',
        title: 'First Division in B.Lib.I.Sc.',
        issuer: 'Indira Gandhi National Open University (IGNOU)',
        year: '2019',
        description:
          'Awarded First Division (65.00%) in Bachelor of Library and Information Science across theory and practical document processing courses.',
      },
      {
        id: 'ma-cgpa',
        title: 'M.A. Economics — 7.78 CGPA',
        issuer: 'Chaudhary Devi Lal University, Sirsa',
        year: '2019',
        description:
          'Completed Master of Arts in Economics from Govt. National College, Sirsa with strong performance in Research Methodology and Computer Applications.',
      },
      {
        id: 'nss-merit',
        title: 'N.S.S. Merit Certificate (2 Years)',
        issuer: 'Chaudhary Devi Lal University, Sirsa',
        year: '2014 – 2016',
        description:
          'Completed two years as a National Service Scheme (N.S.S.) Volunteer at Govt. College for Women, Sirsa, including the 7-day N.S.S. Special Camp (Jan 2015).',
      },
    ],
  },
  contact: {
    label: '06 — GET IN TOUCH',
    heading: "Let's connect",
    description:
      'Interested in discussing a Librarian or Library Assistant opportunity at your school, college, or institution? Feel free to reach out.',
    email: null,
    phone: null,
    linkedin: null,
    location: 'Sirsa, Haryana (125075), India',
  },
};
