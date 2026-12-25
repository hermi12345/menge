// Central content for the portfolio — sourced from CV (November 2026).
// Personal details excluded by request: date of birth, marital status, children.

export const profile = {
  name: 'Mengistu Girma Zewudie',
  title: 'Senior Business Executive',
  titleLine: 'Manufacturing and Industrial Operations',
  rolesLine: 'COO  ·  General Manager',
  specialisation:
    'Operations leadership and performance improvement in manufacturing and FMCG',
  location: 'Addis Ababa, Ethiopia',
  phoneDisplay: '+251 919 50 90 33',
  phoneHref: 'tel:+251919509033',
  whatsappHref: 'https://wa.me/251919509033',
  email: 'kidusmengusta@gmail.com',
  emailHref: 'mailto:kidusmengusta@gmail.com',
  cvPath: './docs/Mengistu-Girma-Zewudie-CV.pdf',
  summary:
    'Senior business executive with 18+ years of progressive leadership in heavy manufacturing, FMCG and industrial operations — advancing from plant engineering to General Manager. Proven record of directing multi-site operations, plant expansions and installations, cost-reduction programmes and large-scale industrial projects.',
};

export const stats = [
  { value: 18, suffix: '+', label: 'Years of leadership', sub: 'Heavy manufacturing, FMCG & industry' },
  { value: 6, suffix: '', label: 'Industry sectors', sub: 'Sugar · Mining · Beverages · Petrochemicals · Textiles · Coffee' },
  { value: 5, suffix: '', label: 'Advisory companies', sub: 'Concurrent technical-support portfolio' },
  { value: 5, suffix: '', label: 'Languages', sub: 'Amharic · Afaan Oromo · English · Tigrigna · Turkish' },
];

export const sectors = [
  'Coffee FMCG & Beverage',
  'Mining & Dimension Stone',
  'Sugar',
  'Petrochemicals & Packaging',
  'Textiles',
  'Water & Beverages',
];

export const competencies = [
  {
    title: 'Strategic Planning & Business Growth',
    text: 'Aligning plant and company operations with board and group strategy, then executing through clear plans and budgets.',
  },
  {
    title: 'P&L, Budgeting & Cost Control',
    text: 'Full accountability for budgets and cost-effective operations — a relentless focus on efficiency, waste reduction and value creation.',
  },
  {
    title: 'Multi-Site Operations Management',
    text: 'Directing quarries, processing factories and production plants simultaneously, with disciplined reporting to boards and group executives.',
  },
  {
    title: 'Manufacturing & Plant Management',
    text: 'End-to-end plant leadership across production, maintenance, quality, HR, logistics and corporate services.',
  },
  {
    title: 'Process Optimisation & Efficiency',
    text: 'Designing and implementing operational systems that significantly improve efficiency, machine performance and daily output.',
  },
  {
    title: 'Quality, Safety & Regulatory Compliance',
    text: 'Ensuring compliance with product standards, labour, safety, environmental and CSR policies across every operation.',
  },
  {
    title: 'Mergers, Acquisitions & Integration',
    text: 'Evaluating technical and financial feasibility of projects and ventures, advising owners and boards on viability and execution.',
  },
  {
    title: 'Workforce Planning & Talent Development',
    text: 'Building cohesive, motivated teams; developing personnel and preparing successors for key roles.',
  },
];

export const experienceFilters = ['All', 'Executive Leadership', 'Plant Operations', 'Engineering'];

export const experience = [
  {
    role: 'General Manager',
    company: 'Great Abyssinia PLC',
    sector: 'Coffee FMCG & Beverage',
    period: 'May 2025 — Present',
    location: 'Addis Ababa, Ethiopia',
    category: 'Executive Leadership',
    tags: ['FMCG', 'Operations', 'Strategy Execution'],
    points: [
      'Lead daily operations, workforce management and the execution of strategic initiatives across the coffee FMCG and beverage portfolio.',
      'Ensure production, quality, supply and commercial activities are managed efficiently and remain aligned with board and executive directives, while driving cost discipline and operational performance.',
    ],
  },
  {
    role: 'Advisor & Technical Support',
    company: 'LAYK MM General Business PLC · Lemaref Trading · Bana Dimensional Stone · Sun Flow Energy (USA)',
    sector: 'Multi-company advisory portfolio',
    period: 'Nov 2024 — May 2025',
    location: 'Ethiopia / USA',
    category: 'Executive Leadership',
    tags: ['Advisory', 'New Ventures', 'Feasibility'],
    points: [
      'Oversaw and implemented projects and new business ventures, providing technical support to ongoing operations across four portfolio companies.',
      'Evaluated the technical and financial feasibility of proposed projects, advising owners and management on viability and execution.',
    ],
  },
  {
    role: 'General Manager',
    company: 'National Mining Corporation PLC — MIDROC Investment Group',
    sector: 'Mining, quarries & processing',
    period: 'Nov 2022 — Nov 2024',
    location: 'Ethiopia',
    category: 'Executive Leadership',
    tags: ['Mining', 'Quarries', 'Plant Installation'],
    points: [
      'Directed the organisation’s quarries and processing factories, with full oversight of Quarry Operations, the Coal Project (factory installation), Production, Engineering & Technical, Marketing & Sales, Procurement, HR, Planning & IT, and Legal Services.',
      'Coordinated factory installation and commissioning for the coal project, aligning production, engineering and commercial functions with group strategy.',
    ],
  },
  {
    role: 'Plant Manager',
    company: 'Asku PLC — ABIG',
    sector: 'Water & beverages',
    period: 'Sep 2018 — Nov 2022',
    location: 'Ethiopia',
    category: 'Plant Operations',
    tags: ['Beverages', 'Quality', 'Logistics'],
    points: [
      'Partnered with the COO to draft, agree and implement plant strategy and budget.',
      'Led all levels of employees and managers across HR & Administration, Production, Maintenance, Quality and Logistics — ensuring compliance with product, labour, safety, environmental and CSR policies.',
      'Managed production of the Aquaddis water brand, Royal Crown Tonic, Orange, Lemon, Soda Water and Mango Juice.',
    ],
  },
  {
    role: 'Plant Manager',
    company: 'Berbero Petro Chemical Industry PLC — ABIG',
    sector: 'Petrochemicals & packaging',
    period: 'May 2016 — Sep 2018',
    location: 'Ethiopia',
    category: 'Plant Operations',
    tags: ['Packaging', 'Expansion', 'Output'],
    points: [
      'Integral part of plant operations and special new expansion projects, developing and maintaining a motivated staff.',
      'Set, pursued and achieved budgetary and production targets — maximising daily output of preforms, caps, films and packaging machinery and improving machine performance.',
    ],
  },
  {
    role: 'Factory Technical Team Leader — Head of Mechanical Division',
    company: 'Fincha Sugar Factory',
    sector: 'Sugar — heavy industry',
    period: 'Jul 2015 — Apr 2016',
    location: 'Fincha, Oromia, Ethiopia',
    category: 'Engineering',
    tags: ['Mechanical Engineering', 'Utilities', 'Maintenance'],
    points: [
      'Led all mechanical engineering activities: cane preparation & extraction plant, oxygen plant, factory workshop, design services, irrigation pumps and village water-treatment units.',
      'Deputised for the Deputy General Manager – Factory Operations; led steam generation and utilities teams (water treatment, compressors, power turbines & distribution).',
      'Prepared annual to daily plans, budgets and reports; managed maintenance scheduling, spare parts, design modifications and factory performance analysis.',
    ],
  },
  {
    role: 'Senior Mechanical Engineer',
    company: 'Fincha Sugar Factory',
    sector: 'Sugar — heavy industry',
    period: 'Jun 2014 — Jul 2015',
    location: 'Fincha, Oromia, Ethiopia',
    category: 'Engineering',
    tags: ['Shift Maintenance', 'Design', 'Team Training'],
    points: [
      'Led shift maintenance activities and managed successful plant operations; hired and trained graduate engineers.',
      'Evaluated new and modified design information — detail and assembly drawings, design calculations, system layouts and engineering specifications.',
    ],
  },
  {
    role: 'Mechanical Maintenance Supervisor / Plant Engineer',
    company: 'Fincha Sugar Factory',
    sector: 'Sugar — heavy industry',
    period: 'Jul 2012 — Jun 2014',
    location: 'Fincha, Oromia, Ethiopia',
    category: 'Engineering',
    tags: ['Plant Engineering', 'Supervision'],
    points: [
      'Guided maintenance teams to complete job tasks quickly and accurately, with appropriate use of instruments and tools.',
      'Served as technical resource for cane preparation, sugar extraction, the boiling house and steam/energy generation equipment.',
    ],
  },
  {
    role: 'Production Shift Leader',
    company: 'ELSE Addis Industrial Group',
    sector: 'Textiles — spinning',
    period: 'Feb 2011 — Apr 2012',
    location: 'Addis Ababa, Ethiopia',
    category: 'Plant Operations',
    tags: ['Textiles', 'Production', 'Quality'],
    points: [
      'Led shift production and maintenance across the full spinning process, safeguarding quality and ensuring every shift met standard.',
      'Assigned individual work plans and reviewed jobs to ensure tasks were completed within expected parameters.',
    ],
  },
  {
    role: 'Production & Technical Engineer',
    company: 'AYKA Addis Investment Group',
    sector: 'Textiles — yarn production',
    period: 'Dec 2008 — Feb 2011',
    location: 'Addis Ababa, Ethiopia',
    category: 'Plant Operations',
    tags: ['Textiles', 'Production Engineering'],
    points: [
      'Supervised yarn production flows from raw-material stock to final product as shift supervisor, managing process, production and technical aspects to standard.',
    ],
  },
];

export const achievements = [
  {
    title: 'Budget & cost delivery',
    text: 'Led teams to consistently achieve budgeted results and cost-effective operations.',
  },
  {
    title: 'Operational systems',
    text: 'Designed and implemented highly effective systems that significantly improved efficiency and operations.',
  },
  {
    title: 'Leadership in complexity',
    text: 'Proven leadership across complex, diversified operating environments and multi-site organisations.',
  },
  {
    title: 'Talent & succession',
    text: 'Demonstrated personnel growth and development, creating successors for key roles.',
  },
  {
    title: 'Employee relations',
    text: 'Motivated teams and built trust between employees, management and ownership.',
  },
];

export const strengths = [
  { title: 'Decisive leadership', text: 'Sound judgment and accountability under pressure in complex, diversified environments.' },
  { title: 'People management', text: 'Strong interpersonal skills; builds cohesion, trust and motivation across teams.' },
  { title: 'Team building', text: 'Proven record of developing personnel and preparing successors.' },
  { title: 'Cost consciousness', text: 'Relentless focus on efficiency, waste reduction and value creation.' },
  { title: 'Adaptability', text: 'Fair, positive and effective amid change and diverse challenges.' },
];

export const education = [
  {
    degree: 'Master of Business Administration (MBA)',
    field: 'General Business Administration',
    institution: 'St. Mary’s University',
    location: 'Addis Ababa, Ethiopia',
    period: '2016 — 2019',
  },
  {
    degree: 'Bachelor of Science (BSc), Mechanical Engineering',
    field: 'Mechanical Engineering',
    institution: 'Mekelle University',
    location: 'Mekelle, Ethiopia',
    period: '2001 — 2007',
  },
];

export const languages = [
  { name: 'Amharic', level: 'Native', percent: 100 },
  { name: 'Afaan Oromo', level: 'Native', percent: 100 },
  { name: 'English', level: 'Professional', percent: 90 },
  { name: 'Tigrigna', level: 'Conversational', percent: 65 },
  { name: 'Turkish', level: 'Conversational', percent: 60 },
];

export const portfolioFilters = [
  'All',
  'Executive Portraits',
  'Leadership',
  'Operations',
  'Plant & Projects',
  'People & Teams',
];

export const portfolio = [
  {
    src: './images/ai-ceo-portrait.jpg',
    title: 'Executive Portrait',
    category: 'Executive Portraits',
    caption: 'Executive studio portrait — Senior Business Executive.',
  },
  {
    src: './images/ai-industrial-leader.jpg',
    title: 'Industrial Leader in the Plant',
    category: 'Executive Portraits',
    caption: 'Executive portrait in a modern manufacturing setting with granite slabs.',
  },
  {
    src: './images/with-granite-slab.jpg',
    title: 'Dimension Stone — Polished Slab',
    category: 'Operations',
    caption: 'With a polished granite slab at a stone processing facility — National Mining Corporation era.',
  },
  {
    src: './images/granite-yard-visit.jpg',
    title: 'Granite Yard Site Visit',
    category: 'Leadership',
    caption: 'Leading a site inspection among Semen Red Granite and Galaxy Granite slabs, hard hats on.',
  },
  {
    src: './images/mining-site-group.jpg',
    title: 'Mining & Quarry Site — Team Visit',
    category: 'Plant & Projects',
    caption: 'With the team at a foggy highland mining site, PPE and masks on.',
  },
  {
    src: './images/plant-machinery-team.jpg',
    title: 'New Plant Machinery — Commissioning Team',
    category: 'Plant & Projects',
    caption: 'In front of a new yellow Gaspari polishing line with the technical team.',
  },
  {
    src: './images/plant-team-group.jpg',
    title: 'Plant Team — Safety Vests On',
    category: 'People & Teams',
    caption: 'With plant engineers and operators in front of the new production line.',
  },
  {
    src: './images/factory-team-group.jpg',
    title: 'Factory Team Group Photo',
    category: 'People & Teams',
    caption: 'Group photo with factory staff in uniform — building cohesive, high-performing teams.',
  },
  {
    src: './images/team-discussion.jpg',
    title: 'On-Site Team Discussion',
    category: 'Leadership',
    caption: 'Listening in during an on-site briefing with the operations team.',
  },
  {
    src: './images/site-office-planning.jpg',
    title: 'Site Office — Records & Planning',
    category: 'Operations',
    caption: 'At the site office desk with production records and planning documents.',
  },
  {
    src: './images/image1.jpg',
    title: 'Professional Portrait',
    category: 'Executive Portraits',
    caption: 'Professional portrait photograph.',
  },
  {
    src: './images/image2.jpg',
    title: 'Leadership Moment',
    category: 'Leadership',
    caption: 'Capturing leadership in action.',
  },
  {
    src: './images/image3.jpg',
    title: 'Operational Excellence',
    category: 'Operations',
    caption: 'Operational excellence in manufacturing environment.',
  },
  {
    src: './images/image4.jpg',
    title: 'Plant Operations',
    category: 'Plant & Projects',
    caption: 'Plant operations and project execution.',
  },
];
