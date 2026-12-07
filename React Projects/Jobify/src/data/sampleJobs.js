// Sample fallback job listings used when the public API is unavailable
// or while developing offline. Structure matches normalized Remotive jobs.

const sampleJobs = [
  {
    id: 'sample-101',
    title: 'Frontend React Developer',
    company: 'NovaTech Labs',
    companyLogo: '',
    location: 'Worldwide',
    category: 'Software Development',
    jobType: 'Full-Time',
    salary: '$75,000 - $95,000',
    tags: ['React', 'JavaScript', 'CSS', 'REST API'],
    publishedAt: '2026-12-01',
    url: 'https://remotive.com/remote-jobs/software-dev',
    shortDescription:
      'Build responsive, accessible web interfaces using React, modern JavaScript, and RESTful APIs in a collaborative remote team.',
    description:
      'We are looking for a Frontend React Developer to help build modern web applications for global clients.\n\nResponsibilities:\n- Develop reusable React components and clean user interfaces.\n- Integrate REST APIs with Axios and manage client-side state.\n- Collaborate with designers to ensure mobile, tablet, and desktop responsiveness.\n\nRequirements:\n- Solid understanding of React, hooks (useState, useEffect), and React Router.\n- Familiarity with HTML5, CSS3, and Git workflows.',
  },
  {
    id: 'sample-102',
    title: 'Junior UI/UX Designer',
    company: 'PixelCraft Studio',
    companyLogo: '',
    location: 'USA Only',
    category: 'Design',
    jobType: 'Full-Time',
    salary: '$60,000 - $78,000',
    tags: ['Figma', 'UI Design', 'Wireframing', 'Design Systems'],
    publishedAt: '2026-12-02',
    url: 'https://remotive.com/remote-jobs/design',
    shortDescription:
      'Design intuitive user flows, wireframes, and polished web interfaces alongside our product and engineering teams.',
    description:
      'PixelCraft Studio is hiring a Junior UI/UX Designer to craft clear, user-friendly digital experiences.\n\nResponsibilities:\n- Create wireframes, prototypes, and high-fidelity mockups in Figma.\n- Maintain visual consistency across desktop and mobile breakpoints.\n- Gather feedback from user testing and iterate on layouts.\n\nRequirements:\n- Portfolio showcasing web or mobile interface projects.\n- Strong eye for typography, spacing, and color contrast.',
  },
  {
    id: 'sample-103',
    title: 'Backend Node.js Engineer',
    company: 'CloudBridge Systems',
    companyLogo: '',
    location: 'Europe',
    category: 'Software Development',
    jobType: 'Full-Time',
    salary: '$85,000 - $110,000',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'API'],
    publishedAt: '2026-12-03',
    url: 'https://remotive.com/remote-jobs/software-dev',
    shortDescription:
      'Design scalable REST APIs, database schemas, and background services for our remote-first SaaS platform.',
    description:
      'Join CloudBridge Systems as a Backend Node.js Engineer working on reliable cloud APIs.\n\nResponsibilities:\n- Build and maintain RESTful endpoints and database queries.\n- Write unit tests and clear API documentation.\n- Monitor service performance and resolve production issues.\n\nRequirements:\n- Experience with Node.js, Express, and relational databases.\n- Strong problem-solving and communication skills.',
  },
  {
    id: 'sample-104',
    title: 'Product Marketing Specialist',
    company: 'GrowthWave',
    companyLogo: '',
    location: 'Worldwide',
    category: 'Marketing',
    jobType: 'Contract',
    salary: '$45 - $60 / hr',
    tags: ['Content', 'SEO', 'Product Launch', 'Analytics'],
    publishedAt: '2026-12-04',
    url: 'https://remotive.com/remote-jobs/marketing',
    shortDescription:
      'Lead product messaging, launch campaigns, and customer education materials for our B2B software suite.',
    description:
      'GrowthWave is seeking a Product Marketing Specialist to communicate product value clearly to new users.\n\nResponsibilities:\n- Draft landing page copy, feature announcements, and onboarding guides.\n- Analyze campaign metrics and user conversion funnels.\n- Partner with sales and product teams on launch readiness.\n\nRequirements:\n- Proven writing skills and experience marketing software products.\n- Comfortable working independently in a remote environment.',
  },
  {
    id: 'sample-105',
    title: 'Customer Success Associate',
    company: 'HelpDesk Hero',
    companyLogo: '',
    location: 'North America',
    category: 'Customer Service',
    jobType: 'Full-Time',
    salary: '$50,000 - $62,000',
    tags: ['Support', 'Onboarding', 'CRM', 'Communication'],
    publishedAt: '2026-12-05',
    url: 'https://remotive.com/remote-jobs/customer-support',
    shortDescription:
      'Guide new customers through onboarding, answer product questions, and ensure high satisfaction.',
    description:
      'HelpDesk Hero helps remote teams deliver fast customer support.\n\nResponsibilities:\n- Respond to customer inquiries via chat and email with empathy and clarity.\n- Conduct onboarding walkthroughs and maintain help center articles.\n- Share recurring user feedback with the product team.\n\nRequirements:\n- Excellent written communication and troubleshooting skills.\n- Prior experience in customer support or SaaS onboarding is a plus.',
  },
  {
    id: 'sample-106',
    title: 'Data Analyst',
    company: 'MetricPulse',
    companyLogo: '',
    location: 'Worldwide',
    category: 'Data Analysis',
    jobType: 'Part-Time',
    salary: '$40,000 - $55,000',
    tags: ['SQL', 'Python', 'Dashboards', 'Excel'],
    publishedAt: '2026-12-06',
    url: 'https://remotive.com/remote-jobs/data',
    shortDescription:
      'Turn product and customer datasets into clear reports and actionable business insights.',
    description:
      'MetricPulse is looking for a Data Analyst to support weekly reporting and product analytics.\n\nResponsibilities:\n- Write SQL queries to extract and clean business metrics.\n- Build easy-to-read charts and dashboards for leadership.\n- Identify trends in user retention and feature adoption.\n\nRequirements:\n- Strong skills in SQL and spreadsheet modeling.\n- Experience with Python or BI dashboard tools.',
  },
];

export default sampleJobs;
