# Neetu Bala — Librarian Portfolio Website

## Project Overview

Build a professional, elegant, responsive portfolio website for **Neetu Bala**, designed to help her apply for Librarian and Library Professional positions in schools, colleges, universities, and other educational institutions.

The website should present her academic qualifications, professional skills, experience, achievements, and resume in a clean and credible manner.

The portfolio must feel like a professional academic profile, not a generic developer portfolio.

---

## 1. Technology Stack

Use the following technologies:

- React
- TypeScript
- Vite
- Yarn
- CSS for styling
- Lucide React for icons

### Setup Commands

```bash
yarn create vite neetu-bala-portfolio --template react-ts

cd neetu-bala-portfolio

yarn

yarn add lucide-react

yarn dev
```

Use Yarn for package management. Do not use npm commands.

---

## 2. Design Direction

### Theme Name

**The Literary Professional**

Create a sophisticated, minimal, book-inspired visual identity.

The website should communicate:

- Professionalism
- Academic excellence
- Organization
- Knowledge management
- Love for reading
- Trustworthiness

### Color Palette

Use these colors consistently:

| Color        | Hex       | Usage             |
| ------------ | --------- | ----------------- |
| Warm Ivory   | `#F7F3E9` | Main background   |
| Forest Green | `#244B3B` | Primary color     |
| Deep Green   | `#18352A` | Dark sections     |
| Muted Gold   | `#B69A65` | Accent            |
| Soft Beige   | `#E8E0D1` | Cards and borders |
| Charcoal     | `#292D29` | Body text         |
| White        | `#FFFFFF` | Light cards       |

### Typography

Use an elegant serif font for headings and a clean sans-serif font for body text.

Suggested fonts:

- Headings: Playfair Display or Cormorant Garamond
- Body: Inter or DM Sans

Use Google Fonts if appropriate.

### Visual Style

- Minimal and editorial
- Generous whitespace
- Clean typography
- Soft borders
- Subtle shadows
- Rounded corners used sparingly
- Book and library-inspired visual details
- Smooth transitions
- Professional and calm appearance

Avoid:

- Excessive gradients
- Neon colors
- Heavy animations
- Overly rounded UI
- Generic dashboard design
- Developer-style skill percentage bars
- Unnecessary decorative elements

---

## 3. Website Structure

Create a single-page portfolio with smooth navigation.

### Navbar

Include:

- Neetu Bala logo or monogram `NB`
- About
- Qualifications
- Skills
- Experience
- Contact
- Resume button

Navbar requirements:

- Sticky navigation
- Transparent or subtle background initially
- Background transition on scroll
- Mobile hamburger menu
- Accessible navigation
- Smooth scrolling

---

## 4. Hero Section

Create a visually strong hero section.

### Content

Small label:

`LIBRARY PROFESSIONAL`

Main heading:

`Neetu Bala`

Headline:

`Organizing Knowledge. Inspiring Readers.`

Description:

`A dedicated library professional passionate about knowledge management, organized collections, and creating meaningful reading experiences.`

This description is placeholder content and should be editable.

### CTA Buttons

Primary button:

`Download Resume`

Secondary button:

`Explore Portfolio`

### Hero Layout

Desktop:

- Left side: text and CTA buttons
- Right side: profile image or elegant library-inspired visual

Mobile:

- Stacked layout
- Text first
- Image below or beside the heading where space allows

Use a professional profile photograph only if provided.

If no photograph is available, use a tasteful library image or an abstract book-inspired composition.

Do not generate or invent a personal photograph of Neetu Bala.

---

## 5. About Section

Section label:

`01 — ABOUT ME`

Heading:

`A little about me`

Create a professional introduction section.

Include:

- Personal introduction
- Interest in library science
- Professional approach
- Commitment to organized and accessible library resources
- Interest in supporting students, teachers, researchers, and readers

All personal information must come from actual user-provided details.

Use editable placeholder text until the real information is available.

---

## 6. Education & Qualifications

Section label:

`02 — EDUCATION`

Heading:

`Academic Background`

Display qualifications in a clean timeline or academic cards.

Each qualification should include:

- Degree or course name
- Institution name
- Year of completion
- Relevant specialization, if applicable

Possible qualification fields:

- B.Lib.I.Sc.
- M.Lib.I.Sc.
- Graduation
- Post-graduation
- Certifications

Do not assume Neetu Bala has completed any of these qualifications.

Only display the qualifications that are actually provided.

---

## 7. Skills & Expertise

Section label:

`03 — EXPERTISE`

Heading:

`Skills that support knowledge`

Create elegant skill cards or grouped lists.

Possible librarian-specific skills:

### Library Management

- Library organization
- Book accessioning
- Collection management
- Book circulation

### Cataloguing & Classification

- Cataloguing
- Classification
- Bibliographic records
- Library resource organization

### Reader Services

- Reference services
- Reader assistance
- Information retrieval
- Reading promotion

### Digital Library Skills

- Library management software
- Digital catalogues
- Computer applications
- Digital resource management

Only include skills that Neetu Bala actually possesses.

Do not show fake proficiency percentages.

---

## 8. Experience Section

Section label:

`04 — EXPERIENCE`

Heading:

`Professional Journey`

Display experience using a vertical timeline.

Each experience entry should contain:

- Job title
- Organization name
- Employment period
- Location
- Responsibilities
- Key contributions

If she has no professional experience, do not fabricate employment.

Instead, display a suitable section such as:

`Academic & Practical Experience`

This can include genuine internships, academic projects, library training, or volunteer work.

---

## 9. Projects & Work Samples

Section label:

`05 — SELECTED WORK`

Heading:

`Projects & Contributions`

This section should demonstrate practical library-related work.

Possible examples:

- Library organization project
- Book classification project
- Cataloguing assignment
- Digital library project
- Reading activity organization
- Library internship work

Each project card should include:

- Project title
- Short description
- Relevant skills
- Image or document preview, if available

Do not create fake projects.

If no projects are available, hide this section or show a clearly marked placeholder during development.

---

## 10. Achievements & Certifications

Create an optional section for:

- Certificates
- Workshops
- Training programs
- Academic achievements
- Awards
- Professional development

Use compact cards with a clean academic style.

Only display verified achievements.

---

## 11. Contact Section

Section label:

`06 — GET IN TOUCH`

Heading:

`Let's connect`

Description:

`Interested in discussing a library professional opportunity? Feel free to get in touch.`

Include:

- Email
- Phone number
- Location
- LinkedIn profile, if available

Add a contact button.

Use actual contact details only.

Do not invent email addresses, phone numbers, or social media URLs.

---

## 12. Footer

Include:

- Neetu Bala
- Librarian / Library Professional
- Quick navigation links
- Copyright year
- Back to top button

Keep the footer minimal and elegant.

---

## 13. Resume Download

Place the resume PDF inside:

`public/resume.pdf`

Create a download button with the following behavior:

- Download the resume
- Use filename `Neetu-Bala-Resume.pdf`
- Show a clear hover state

Example:

```tsx
<a href="/resume.pdf" download="Neetu-Bala-Resume.pdf">
  Download Resume
</a>
```

Important:

If the resume file is not available, do not create a broken download link.

Hide the button or clearly mark it as a placeholder until the actual resume is added.

---

## 14. Project Folder Structure

Use the following structure:

```text
neetu-bala-portfolio/
│
├── public/
│   ├── resume.pdf
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   │
│   ├── data/
│   │   └── portfolioData.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 15. Centralized Portfolio Data

Keep all portfolio content in:

`src/data/portfolioData.ts`

Create a structured TypeScript object containing:

- Name
- Professional title
- Introduction
- About text
- Education
- Skills
- Experience
- Projects
- Achievements
- Contact details
- Resume path

Components should read content from this file instead of hardcoding personal information.

This will make it easy to update the portfolio later.

---

## 16. Animations & Interactions

Use subtle animations only.

Recommended:

- Fade-in section animations
- Small image hover effects
- Button hover transitions
- Smooth scrolling
- Gentle card transitions

Requirements:

- Keep animations fast and professional
- Avoid excessive motion
- Support `prefers-reduced-motion`
- Do not make the website feel like a gaming or tech landing page

---

## 17. Responsive Design

The website must work properly on:

- Mobile phones
- Tablets
- Laptops
- Desktop screens

Use responsive CSS breakpoints.

Mobile requirements:

- Responsive navbar
- Readable typography
- Proper spacing
- Full-width buttons where appropriate
- No horizontal scrolling
- Properly stacked cards and sections

---

## 18. SEO & Accessibility

Implement:

- Proper page title
- Meta description
- Semantic HTML
- Accessible navigation
- Descriptive image alt text
- Keyboard-friendly interactions
- Proper color contrast
- Meaningful button labels

Suggested page title:

`Neetu Bala | Librarian & Library Professional`

Suggested meta description:

`Explore the professional portfolio of Neetu Bala, including her qualifications, library management skills, experience, and professional achievements.`

---

## 19. Important Content Rules

Do not invent or assume any personal information.

Never fabricate:

- Education
- Employment history
- Job titles
- Experience duration
- Certifications
- Achievements
- Library software proficiency
- Contact details
- Project results
- Professional statistics

Use clearly marked editable placeholders where information is missing.

The final website must be ready for real content to be inserted without redesigning the entire layout.

---

## 20. Final Quality Requirements

Before completing the project, verify:

- The website looks polished and professional
- The design follows the selected color palette
- All sections are properly connected
- Navigation works
- Resume download works when the file exists
- Mobile layout is correct
- No broken images
- No broken links
- No TypeScript errors
- No console errors
- No unnecessary dependencies
- All personal information is editable from the data file

The final result should look like a premium personal portfolio for an academic and library professional.

**Build the complete website, not just a wireframe or static screenshot.**
