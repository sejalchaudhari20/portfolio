/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Skill, Project, Experience } from './types';

export const PERSONAL_INFO = {
  name: 'Sejal Chaudhari',
  title: 'Senior Web Developer | Front-End Developer | Team Lead',
  yearsOfExperience: '10+ Years',
  email: 'sejalchaudhari.designer@gmail.com',
  location: 'Surat, Gujarat', // Defaulting to a hub, or can be general
  github: 'https://github.com/sejalchaudhari', // Standard GitHub format
  linkedin: 'https://linkedin.com/in/sejalchaudhari',
  about: 'Passionate and results-driven Senior Front-End Developer / Team Lead with 10+ years of professional experience in web development and design, including 3+ years of specialized experience in Front-End Development. Skilled in HTML5, CSS3/SCSS, JavaScript, Bootstrap, Angular, WordPress, and responsive UI development. Experienced in AI-assisted software development, leveraging Generative AI and modern AI tools to accelerate development, debugging, code optimization, documentation, and UI/UX implementation. Strong experience in translating Figma, Adobe XD, and Photoshop designs into pixel-perfect, scalable interfaces while leading development teams and delivering high-quality solutions within deadlines.',
  philosophy: 'I believe in architectural integrity, optimized load-times, and intuitive user experiences. Crafting elegant code is just as important as delivering stunning visuals.'
};

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'HTML5 & CSS3', category: 'frontend', rating: 98, icon: 'Code' },
  { name: 'SCSS / SASS', category: 'frontend', rating: 95, icon: 'Palette' },
  { name: 'JavaScript (ES6+)', category: 'frontend', rating: 95, icon: 'FileCode' },
  { name: 'Bootstrap', category: 'frontend', rating: 95, icon: 'Grid' },
  { name: 'jQuery', category: 'frontend', rating: 90, icon: 'FileCode' },
  
  // Frameworks & CMS
  { name: 'Angular', category: 'frameworks', rating: 92, icon: 'Flame' },
  { name: 'WordPress', category: 'frameworks', rating: 90, icon: 'FileWord' },
  { name: 'DNN & Wix', category: 'frameworks', rating: 85, icon: 'Layers' },
  
  // AI & Tooling
  { name: 'Generative AI', category: 'tools', rating: 90, icon: 'Cpu' },
  { name: 'GitHub Copilot', category: 'tools', rating: 95, icon: 'Cpu' },
  { name: 'Git', category: 'tools', rating: 90, icon: 'GitBranch' },
  
  // UI/UX & Design
  { name: 'Figma & Adobe XD', category: 'frontend', rating: 90, icon: 'Layout' },
  { name: 'Photoshop', category: 'frontend', rating: 85, icon: 'Image' }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    role: 'Team Lead | Senior Front-End Developer',
    company: 'Toshal Infotech Pvt. Ltd.',
    location: 'Surat, Gujarat',
    duration: 'January 2017 – Present',
    description: [
      'Develop responsive and high-performance websites and web applications.',
      'Build modern user interfaces using HTML5, CSS3, JavaScript, Bootstrap, Angular, and jQuery.',
      'Convert UI/UX designs from Figma, Adobe XD, and Photoshop into pixel-perfect responsive websites.',
      'Collaborate closely with designers, project managers, and backend developers.',
      'Develop and maintain WordPress websites and custom themes.',
      'Mentor junior developers and establish coding standards within the team.',
      'Lead a team of web developers and oversee project planning, task allocation, and code reviews.'
    ],
    skillsUsed: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Angular', 'jQuery', 'WordPress', 'Figma', 'Adobe XD']
  },
  {
    id: 'exp2',
    role: 'Junior Web Designer',
    company: 'Narola Infotech',
    location: 'Surat, Gujarat',
    duration: 'April 2016 – December 2016',
    description: [
      'Designed and developed responsive website layouts.',
      'Converted PSD designs into HTML/CSS.',
      'Worked on website maintenance and bug fixing.',
      'Learned modern web development workflows and best practices.'
    ],
    skillsUsed: ['HTML', 'CSS', 'PSD', 'Web Design']
  }
];

export const PROJECTS: (Project & { image: string })[] = [
  {
    id: 'cleanserv',
    title: 'CleanServ Portal',
    description: 'A comprehensive management portal for cleaning services with booking and scheduling.',
    longDescription: 'Developed a robust web application for managing cleaning service operations, featuring real-time booking, staff scheduling, and customer management.',
    tags: ['Angular', 'TypeScript', 'SCSS', 'Bootstrap'],
    role: 'Front-End Developer',
    highlights: [
      'Implemented responsive design for seamless mobile and desktop experience.',
      'Integrated real-time scheduling APIs.',
      'Optimized UI for high conversion rates.'
    ],
    category: 'UI / UX Design',
    featured: true,
    image: '/projects/CleanServ.jpg'
  },
  {
    id: 'fashion',
    title: 'Fashion eCommerce Hub',
    description: 'A modern and scalable eCommerce platform for fashion retail.',
    longDescription: 'Created a visually stunning and highly performant online store for a fashion brand, featuring product catalogs, cart management, and secure checkout.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    role: 'Web Developer',
    highlights: [
      'Built pixel-perfect UI from Figma designs.',
      'Enhanced performance for fast product loading.',
      'Integrated secure payment gateways.'
    ],
    category: 'Enterprise',
    featured: true,
    image: '/projects/fashion.png'
  },
  {
    id: 'menufinal',
    title: 'Digital Restaurant Menu',
    description: 'Interactive digital menu system for modern restaurants.',
    longDescription: 'An interactive and dynamic menu application that allows restaurants to manage their offerings, prices, and specials in real-time.',
    tags: ['Angular', 'jQuery', 'CSS3', 'REST APIs'],
    role: 'Front-End Developer',
    highlights: [
      'Created an intuitive categorization and search feature.',
      'Ensured WCAG accessibility compliance.',
      'Deployed a CMS-driven backend for easy updates.'
    ],
    category: 'UI / UX Design',
    featured: true,
    image: '/projects/MenuFinal.jpg'
  },
  {
    id: 'portfolio',
    title: 'Modern Portfolio',
    description: 'A personal portfolio showcasing design and development skills.',
    longDescription: 'A sleek, responsive portfolio website highlighting previous works, skills, and contact information with smooth animations.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    role: 'Lead Developer',
    highlights: [
      'Implemented fluid animations and transitions.',
      'Designed a responsive grid layout.',
      'Optimized asset loading for high Lighthouse scores.'
    ],
    category: 'CMS / WordPress',
    featured: false,
    image: '/projects/Portfolio.png'
  },
  {
    id: 'villadecore-home',
    title: 'VillaDecore - Home Design',
    description: 'Figma UI/UX design for a premium home decor brand.',
    longDescription: 'Created a stunning, conversion-optimized landing page design for VillaDecore in Figma, focusing on elegant typography, high-quality imagery, and an intuitive user journey.',
    tags: ['Figma', 'UI/UX', 'Prototyping', 'Wireframing'],
    role: 'UI/UX Designer',
    highlights: [
      'Designed a modern and elegant visual language.',
      'Created interactive prototypes for stakeholder review.',
      'Optimized layout for maximum user engagement.'
    ],
    category: 'UI / UX Design',
    featured: true,
    image: '/projects/home.png'
  },
  {
    id: 'villadecore-about',
    title: 'VillaDecore - About Us',
    description: 'Figma UI/UX design showcasing the brand story of VillaDecore.',
    longDescription: 'Designed an engaging About Us page that highlights the heritage and craftsmanship behind VillaDecore products, fostering trust and connection with the audience.',
    tags: ['Figma', 'UI/UX', 'Visual Design'],
    role: 'UI/UX Designer',
    highlights: [
      'Crafted a compelling brand narrative through layout.',
      'Maintained consistent design system and components.',
      'Focused on accessible color contrast and typography.'
    ],
    category: 'UI / UX Design',
    featured: true,
    image: '/projects/aboutus.png'
  },
  {
    id: 'dreamscape',
    title: 'Dreamscape Holidays',
    description: 'A dynamic travel and holiday booking website built with WordPress.',
    longDescription: 'Developed a feature-rich travel website using WordPress to offer seamless holiday package browsing and inquiries.',
    tags: ['WordPress', 'CMS', 'Travel'],
    role: 'Web Developer',
    highlights: [
      'Customized WordPress theme for travel agency needs.',
      'Implemented responsive design and optimized for speed.',
      'Integrated inquiry forms for package bookings.'
    ],
    category: 'CMS / WordPress',
    featured: true,
    image: '/projects/dreamscapeholidayss.png',
    demoUrl: 'https://dreamscapeholidayss.com/'
  },
  {
    id: 'mjkinvestment',
    title: 'MJK Investment',
    description: 'Corporate investment and financial services platform built on DNN.',
    longDescription: 'Designed and developed a robust enterprise-grade corporate website for an investment firm using the DNN CMS platform.',
    tags: ['DNN', 'CMS', 'Enterprise', 'Finance'],
    role: 'Front-End Developer',
    highlights: [
      'Delivered a highly secure and professional corporate UI.',
      'Integrated custom DNN modules.',
      'Ensured cross-browser compatibility and responsive layouts.'
    ],
    category: 'Enterprise',
    featured: true,
    image: '/projects/mjkinvestment.png',
    demoUrl: 'https://mjkinvestment.com/'
  },
  {
    id: 'rapidbrewer',
    title: 'Rapid Brewer',
    description: 'Modern coffee equipment and brewing eCommerce website.',
    longDescription: 'Built an engaging and modern eCommerce website for coffee enthusiasts, featuring a clean layout and streamlined shopping experience.',
    tags: ['WordPress', 'eCommerce', 'CMS'],
    role: 'Web Developer',
    highlights: [
      'Developed custom eCommerce capabilities in WordPress.',
      'Designed a sleek, product-focused user interface.',
      'Optimized the site architecture for better SEO performance.'
    ],
    category: 'CMS / WordPress',
    featured: true,
    image: '/projects/oxo.png',
    demoUrl: 'https://www.rapidbrewer.com/'
  },
  {
    id: 'alleanza',
    title: 'Alleanza',
    description: 'A Wix website presenting Alleanza’s consulting, recruitment, and business support services.',
    longDescription: 'A business website for Alleanza that introduces its consulting services, including HR and business consulting, business re-engineering, startup mentoring, recruitment, and legal compliance management.',
    tags: ['Wix', 'CMS', 'Business Consulting'],
    role: 'Web Developer',
    highlights: [
      'Presented Alleanza’s consulting and business support services.',
      'Organized service information for prospective clients.',
      'Included a clear contact call to action.'
    ],
    category: 'CMS / Wix',
    featured: true,
    image: 'https://static.wixstatic.com/media/c837a6_12e6948582384fcda129b22d4366736af000.png/v1/fill/w_424,h_369,al_c,q_85,usm_0.33_1.00_0.00,enc_avif,quality_auto/c837a6_12e6948582384fcda129b22d4366736af000.png',
    demoUrl: 'https://www.alleanza.in/'
  }
];
