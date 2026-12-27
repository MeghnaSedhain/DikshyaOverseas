export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface DestinationItem {
  id: string;
  isoNumeric: string;
  name: string;
  shortName: string;
  capital: string;
  coordinates: [number, number]; // [lon, lat]
  regionLabel: string;
  description: string;
  keySectors: string[];
  image: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  featured?: boolean;
}

export interface VerifiedStat {
  id: string;
  value?: number;
  suffix?: string;
  label: string;
  note: string;
  qualitative?: string;
}

export const COMPANY_INFO = {
  name: 'Dikshya Overseas',
  legalName: 'Dikshya Overseas Pvt. Ltd.',
  tagline: 'Connecting Talent. Creating Global Opportunities.',
  secondaryTagline: 'Your Future. Our Global Connection.',
  heroHeadlineLine1: 'YOUR TALENT.',
  heroHeadlineLine2: 'OUR GLOBAL CONNECTION.',
  heroSupport:
    'Connecting skilled professionals with trusted international opportunities. Building careers, empowering businesses and shaping a better global workforce.',
  address: 'Tilganga Marg, Airport, Kathmandu, Nepal',
  shortAddress: 'Tilganga Marg, Sinamangal, Kathmandu',
  phone: '+977 1 5921232',
  phoneHref: 'tel:+97715921232',
  email: 'info@dikshyaoverseas.com',
  emailHref: 'mailto:info@dikshyaoverseas.com',
  website: 'https://www.dikshyaoverseas.com/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Tilganga+Marg+Airport+Kathmandu+Nepal',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Tilganga+Marg,+Airport,+Kathmandu,+Nepal&output=embed',
  vision:
    'To be globally recognized as an impactful, efficient, and innovative Human Resources Consulting Partner.',
  mission:
    'Delivering efficient, transparent, and ethical recruitment solutions that enhance client productivity while building lasting international career pathways.',
  chairperson: 'Ms. Dikshya Thapaliya',
  chairpersonRole: 'Chairperson',
  headquartersCoords: [85.324, 27.7172] as [number, number], // Kathmandu, Nepal
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/', label: 'LinkedIn' },
    { name: 'Facebook', href: 'https://www.facebook.com/', label: 'Facebook' },
    { name: 'Twitter / X', href: 'https://x.com/', label: 'Twitter' },
  ],
};

export const HERO_FRAMES = [
  {
    src: '/images/hero-skyline.jpg',
    alt: 'Illuminated modern international financial skyline at twilight',
    caption: 'International Business & Career Hubs',
  },
  {
    src: '/images/hero-airport.jpg',
    alt: 'Modern international airport terminal at dawn with professionals departing',
    caption: 'Seamless Cross-Border Mobilization',
  },
  {
    src: '/images/hero-engineering.jpg',
    alt: 'Skilled engineers overseeing monumental high-rise construction at blue hour',
    caption: 'Infrastructure & Industrial Excellence',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'recruitment',
    number: '01',
    slug: 'recruitment-services',
    eyebrow: 'SERVICE 01',
    title: 'Recruitment Services',
    headline: 'Finding the Right People. Building Stronger Businesses.',
    description:
      'End-to-end international recruitment designed to streamline hiring for global employers. From strategic requirement analysis and rigorous resume evaluation to interview coordination, background verification, and deployment compliance.',
    highlights: [
      'Structured employer consultation & role alignment',
      'Thorough hard & soft skill candidate evaluation',
      'Seamless interview coordination & selection support',
      'Complete documentation & compliance management',
    ],
    image: '/images/service-recruitment.jpg',
    imageAlt: 'Executive recruitment consultation in a sunlit modern glass boardroom',
  },
  {
    id: 'talent-sourcing',
    number: '02',
    slug: 'talent-sourcing',
    eyebrow: 'SERVICE 02',
    title: 'Talent Sourcing & Acquisition',
    headline: 'Exceptional Talent. Global Possibilities.',
    description:
      'Proactive multi-channel talent sourcing connecting capable professionals from Nepal with reputable international employers. Combining our established candidate network, industry outreach, and structured evaluation methods.',
    highlights: [
      'Targeted multi-channel & digital sourcing outreach',
      'Proactive candidate pool curation across 14 sectors',
      'University, vocational & technical network reach',
      'Transparent role matching and salary benchmarking',
    ],
    image: '/images/service-talent.jpg',
    imageAlt: 'Skilled international professionals across engineering, technical, and hospitality fields',
  },
  {
    id: 'training-hub',
    number: '03',
    slug: 'training-hub',
    eyebrow: 'SERVICE 03',
    title: 'Entry to Training Hub',
    headline: "Preparing People for Tomorrow's Opportunities.",
    description:
      'Recognizing that workforce readiness is a continuous journey, our training hub prepares candidates with practical orientation, technical readiness, workplace safety awareness, and cultural preparation for international assignments.',
    highlights: [
      'Practical trade & technical skill preparation',
      'International workplace & safety orientation',
      'Cross-cultural readiness & communication skills',
      'Pre-departure guidance and post-placement support',
    ],
    image: '/images/service-training.jpg',
    imageAlt: 'Technical instructor training skilled specialists in a clean modern training hub',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction',
    name: 'Construction & Contracting',
    category: 'Infrastructure',
    description: 'Civil, structural, finishing, and heavy infrastructure professionals for international projects.',
    image: '/images/ind-construction.jpg',
    span: 'wide',
  },
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    category: 'Energy',
    description: 'Specialized technical personnel supporting refinery, petrochemical, and energy operations.',
    image: '/images/corridor-saudi-kuwait.png',
    span: 'tall',
  },
  {
    id: 'transport',
    name: 'Transport',
    category: 'Mobility',
    description: 'Licensed commercial drivers, fleet coordinators, and transport logistics teams.',
    image: '/images/ind-transport.jpg',
    span: 'standard',
  },
  {
    id: 'shipping',
    name: 'Shipping',
    category: 'Maritime',
    description: 'Port operations, cargo handling, and maritime logistics support personnel.',
    image: '/images/ind-shipping.jpg',
    span: 'standard',
  },
  {
    id: 'health-sector',
    name: 'Health Sector',
    category: 'Healthcare',
    description: 'Support staff and care professionals serving modern hospitals and medical centers.',
    image: '/images/ind-healthcare.jpg',
    span: 'wide',
  },
  {
    id: 'operation-maintenance',
    name: 'Operation & Maintenance',
    category: 'Engineering',
    description: 'HVAC, electrical, mechanical, and preventive plant maintenance specialists.',
    image: '/images/service-training.jpg',
    span: 'standard',
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    category: 'Services',
    description: 'Guest relations, culinary, housekeeping, and food & beverage teams for luxury brands.',
    image: '/images/hero-skyline.jpg',
    span: 'standard',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    category: 'Industrial',
    description: 'Production operators, quality inspectors, and technical assembly specialists.',
    image: '/images/hero-engineering.jpg',
    span: 'standard',
  },
  {
    id: 'security-guards',
    name: 'Security Guards',
    category: 'Protection',
    description: 'Disciplined, vetted security personnel for commercial, residential, and corporate sites.',
    image: '/images/hero-airport.jpg',
    span: 'standard',
  },
  {
    id: 'facility-management',
    name: 'Facility Management',
    category: 'Built Environment',
    description: 'Integrated building upkeep, technical upkeep, and corporate environment teams.',
    image: '/images/dest-saudi.jpg',
    span: 'standard',
  },
  {
    id: 'mining',
    name: 'Mining',
    category: 'Resources',
    description: 'Skilled operators and safety-conscious crews for resource extraction operations.',
    image: '/images/corridor-saudi-kuwait.png',
    span: 'standard',
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    category: 'Agri-Tech',
    description: 'Modern greenhouse, cultivation, and commercial agricultural workforce support.',
    image: '/images/about-story.jpg',
    span: 'standard',
  },
  {
    id: 'fmcg',
    name: 'FMCG',
    category: 'Consumer Goods',
    description: 'Supply chain, warehousing, packaging, and fast-moving consumer goods teams.',
    image: '/images/ind-transport.jpg',
    span: 'standard',
  },
  {
    id: 'other-industries',
    name: 'Other Industries',
    category: 'Custom Staffing',
    description: 'Tailored cross-sector talent solutions shaped around specialized client requirements.',
    image: '/images/service-talent.jpg',
    span: 'standard',
  },
];

// Accurate ISO-3166-1 numeric codes matching world-atlas/countries-110m.json
// and real-world [longitude, latitude] capital coordinates
export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'saudi-arabia',
    isoNumeric: '682',
    name: 'Saudi Arabia',
    shortName: 'Saudi Arabia',
    capital: 'Riyadh',
    coordinates: [46.6753, 24.7136],
    regionLabel: 'Gulf Cooperation Council',
    description:
      'Supporting major infrastructure, contracting, operation & maintenance, hospitality, and industrial developments across the Kingdom.',
    keySectors: ['Construction & Contracting', 'Operation & Maintenance', 'Oil & Gas', 'Transport'],
    image: '/images/dest-saudi.jpg',
  },
  {
    id: 'uae',
    isoNumeric: '784',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    capital: 'Abu Dhabi / Dubai',
    coordinates: [54.3773, 24.4539],
    regionLabel: 'Gulf Cooperation Council',
    description:
      'Connecting skilled professionals with leading employers in high-rise construction, luxury hospitality, security, transport, and facility management.',
    keySectors: ['Hospitality', 'Construction & Contracting', 'Facility Management', 'Security Guards'],
    image: '/images/hero-skyline.jpg',
  },
  {
    id: 'oman',
    isoNumeric: '512',
    name: 'Oman',
    shortName: 'Oman',
    capital: 'Muscat',
    coordinates: [58.3829, 23.588],
    regionLabel: 'Gulf Cooperation Council',
    description:
      'Providing reliable manpower solutions for coastal hospitality, energy projects, maritime shipping, and commercial operations.',
    keySectors: ['Oil & Gas', 'Shipping', 'Hospitality', 'Operation & Maintenance'],
    image: '/images/ind-shipping.jpg',
  },
  {
    id: 'bahrain',
    isoNumeric: '048',
    name: 'Bahrain',
    shortName: 'Bahrain',
    capital: 'Manama',
    coordinates: [50.5577, 26.0667],
    regionLabel: 'Gulf Cooperation Council',
    description:
      'Partnering with organizations across industrial fabrication, corporate facility services, hospitality, and commercial security.',
    keySectors: ['Manufacturing', 'Hospitality', 'Facility Management', 'Security Guards'],
    image: '/images/hero-airport.jpg',
  },
  {
    id: 'malaysia',
    isoNumeric: '458',
    name: 'Malaysia',
    shortName: 'Malaysia',
    capital: 'Kuala Lumpur',
    coordinates: [101.6869, 3.139],
    regionLabel: 'Southeast Asia',
    description:
      'Delivering disciplined workforce solutions for modern manufacturing plants, FMCG logistics, agriculture, and corporate security services.',
    keySectors: ['Manufacturing', 'FMCG', 'Security Guards', 'Agriculture'],
    image: '/images/hero-engineering.jpg',
  },
  {
    id: 'kuwait',
    isoNumeric: '414',
    name: 'Kuwait',
    shortName: 'Kuwait',
    capital: 'Kuwait City',
    coordinates: [47.9774, 29.3759],
    regionLabel: 'Gulf Cooperation Council',
    description:
      'Supplying vetted technical and service professionals for energy infrastructure, healthcare support, retail supply chains, and maintenance.',
    keySectors: ['Oil & Gas', 'Health Sector', 'Operation & Maintenance', 'Transport'],
    image: '/images/corridor-saudi-kuwait.png',
  },
  {
    id: 'qatar',
    isoNumeric: '634',
    name: 'Qatar',
    shortName: 'Qatar',
    capital: 'Doha',
    coordinates: [51.531, 25.2854],
    regionLabel: 'Gulf Cooperation Council',
    description:
      'Building dependable talent pipelines across civil contracting, energy operations, integrated facility management, and corporate security.',
    keySectors: ['Construction & Contracting', 'Oil & Gas', 'Facility Management', 'Security Guards'],
    image: '/images/cta-skyline.jpg',
  },
];

export const RECRUITMENT_PROCESS: ProcessStage[] = [
  {
    step: '01',
    title: 'Client Consultation',
    subtitle: 'Requirement Analysis',
    description:
      'Direct coordination with international employers to understand exact staffing needs, technical specifications, working terms, and mobilization timelines.',
  },
  {
    step: '02',
    title: 'Talent Sourcing',
    subtitle: 'Proactive Acquisition',
    description:
      'Structured outreach across our candidate database, industry networks, digital platforms, and vocational channels to identify qualified applicants.',
  },
  {
    step: '03',
    title: 'Screening & Shortlisting',
    subtitle: 'Rigorous Evaluation',
    description:
      'Preliminary interviews, credential verification, and skill assessments evaluating both technical competency and readiness for overseas deployment.',
  },
  {
    step: '04',
    title: 'Interviews & Assessment',
    subtitle: 'Employer Selection',
    description:
      'Facilitating direct in-person or virtual employer interviews and practical trade tests so partners select the strongest cultural and technical fit.',
  },
  {
    step: '05',
    title: 'Documentation & Preparation',
    subtitle: 'Compliance & Orientation',
    description:
      'Coordinating documentation, medical clearances, visa procedures, and pre-departure orientation to ensure ethical, compliant mobilization.',
  },
  {
    step: '06',
    title: 'Deployment & Support',
    subtitle: 'Lasting Partnerships',
    description:
      'Organized travel coordination from Kathmandu followed by ongoing post-placement communication supporting both employers and deployed personnel.',
  },
];

export const WHY_PILLARS: PillarItem[] = [
  {
    id: 'approach',
    number: '01',
    title: 'Professional Recruitment Approach',
    description:
      'A disciplined, transparent end-to-end process built around clear communication, ethical standards, and zero hidden practices.',
  },
  {
    id: 'sourcing',
    number: '02',
    title: 'Talent Sourcing Expertise',
    description:
      'Decade-plus cumulative team experience identifying, vetting, and matching capable Nepali talent to specialized international roles.',
  },
  {
    id: 'industry',
    number: '03',
    title: 'Cross-Industry Understanding',
    description:
      'Practical recruitment capability across 14 core sectors—from construction and oil & gas to healthcare, hospitality, and manufacturing.',
  },
  {
    id: 'global',
    number: '04',
    title: 'International Connections',
    description:
      'Active destination corridors connecting Kathmandu with employers across Saudi Arabia, UAE, Oman, Bahrain, Malaysia, Kuwait, and Qatar.',
  },
  {
    id: 'preparation',
    number: '05',
    title: 'Workforce Preparation',
    description:
      'Our Entry to Training Hub equips candidates with practical orientation, safety awareness, and readiness before stepping into global workplaces.',
  },
  {
    id: 'commitment',
    number: '06',
    title: 'Commitment Beyond Placement',
    description:
      'Dedicated post-deployment communication maintaining accountability and long-term trust with both clients and deployed professionals.',
  },
];

// Strictly verified metrics sourced from the official Dikshya Overseas website.
export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'satisfaction',
    value: 95,
    suffix: '%',
    label: 'Client Satisfaction Rate',
    note: 'Reported on official platform through timely delivery and transparent communication',
  },
  {
    id: 'deployed',
    value: 1014,
    suffix: '+',
    label: 'Personnel Deployed',
    note: 'Skilled professionals placed across international partner markets',
  },
  {
    id: 'countries',
    value: 7,
    suffix: '',
    label: 'Countries Served',
    note: 'Saudi Arabia, UAE, Oman, Bahrain, Malaysia, Kuwait & Qatar',
  },
  {
    id: 'industries',
    value: 14,
    suffix: '',
    label: 'Industry Sectors',
    note: 'From infrastructure and energy to hospitality and healthcare',
  },
  {
    id: 'experience',
    qualitative: '10+ Years',
    label: 'Team Experience',
    note: 'Cumulative leadership and HR consulting experience in international recruitment',
  },
  {
    id: 'transparency',
    qualitative: 'Clear & Ethical',
    label: 'Pricing Model',
    note: 'Transparent recruitment standards with a commitment to compliance',
  },
];

// Official partnership sector labels shown authentically until partner logo files are supplied
export const PARTNERSHIP_REGIONS = [
  'Saudi Arabia Infrastructure Partners',
  'UAE Hospitality & Facilities Groups',
  'Oman Marine & Energy Contractors',
  'Bahrain Industrial & Culinary Networks',
  'Malaysia Manufacturing & Security Employers',
  'Kuwait Energy & Healthcare Organizations',
  'Qatar Contracting & Facilities Leaders',
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'do-vision-2024',
    slug: 'do-vision-creating-sustainable-growth',
    category: 'Corporate Vision',
    date: 'May 27, 2024',
    title: 'DO Vision: Creating Sustainable Growth and Opportunities for All',
    excerpt:
      'Exploring Dikshya Overseas’ commitment to transparent, innovative human resources solutions that foster lasting growth for international employers and Nepali professionals alike.',
    body: [
      'At Dikshya Overseas, growth is measured not only by placements completed, but by the strength and sustainability of the partnerships we build between employers and professionals.',
      'Guided by our vision to be globally recognized as an impactful, efficient, and innovative Human Resources Consulting Partner, our team prioritizes ethical sourcing, thorough skill alignment, and transparent communication throughout every engagement.',
      'By investing in structured preparation through our Entry to Training Hub and maintaining close coordination across seven destination nations, we help create meaningful international careers that uplift families while empowering client productivity.',
    ],
    image: '/images/about-story.jpg',
    featured: true,
  },
  {
    id: 'ethical-recruitment-framework',
    slug: 'transparent-pricing-and-compliance',
    category: 'Standards',
    date: 'Corporate Update',
    title: 'Building Trust Through Transparent Processes & Compliance',
    excerpt:
      'How structured client consultation, rigorous candidate screening, and clear communication underpin our 95% client satisfaction rate.',
    body: [
      'International recruitment demands accountability at every step—from understanding an employer’s operational needs to supporting professionals after arrival.',
      'Dikshya Overseas operates on a transparent pricing model focused on clear compliance with no hidden fees, ensuring both employers and candidates move forward with clarity and mutual confidence.',
      'Our team remains engaged well beyond deployment, keeping open channels of communication to resolve challenges promptly and strengthen long-term cooperation.',
    ],
    image: '/images/service-recruitment.jpg',
  },
  {
    id: 'training-readiness-hub',
    slug: 'entry-to-training-hub-workforce-readiness',
    category: 'Talent Development',
    date: 'Insight',
    title: 'Preparing Tomorrow’s Workforce With the Entry to Training Hub',
    excerpt:
      'Why structured technical, safety, and cultural readiness transforms candidate performance from day one on international assignments.',
    body: [
      'Matching a resume to a job description is only the beginning of successful overseas employment. True readiness encompasses technical proficiency, safety discipline, and cultural adaptability.',
      'Through our Entry to Training Hub, Dikshya Overseas equips candidates with the orientation and foundational preparation required to integrate confidently into international workplaces across the GCC and Malaysia.',
    ],
    image: '/images/service-training.jpg',
  },
];
