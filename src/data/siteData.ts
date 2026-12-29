export interface ServiceSubItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  highlights: string[];
  subItems: ServiceSubItem[];
  image: string;
  imageAlt: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  keyRoles: string[];
  readinessPoints: string[];
  marketIds: string[];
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

export interface LeaderMember {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedin?: string;
}

export interface OfficialCertificate {
  id: string;
  title: string;
  authority: string;
  numberLabel: string;
  number: string;
  issuedDate: string;
  image: string;
}

export interface ClientLogo {
  name: string;
  country: string;
  image: string;
  website?: string;
}

export interface NewsSectionBlock {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface NewsArticle {
  id: string;
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  sections?: NewsSectionBlock[];
  image: string;
  featured?: boolean;
}

export interface VerifiedStat {
  id: string;
  value?: number;
  suffix?: string;
  display?: string;
  label: string;
  note: string;
  qualitative?: string;
}

export const COMPANY_INFO = {
  name: 'Dikshya Overseas',
  legalName: 'Dikshya Overseas Pvt. Ltd.',
  tagline: 'Hire Better, Succeed Faster',
  secondaryTagline: 'Connecting Talent. Creating Global Opportunities.',
  heroHeadlineLine1: 'YOUR TALENT.',
  heroHeadlineLine2: 'OUR GLOBAL CONNECTION.',
  heroSupport:
    'Connecting skilled professionals from Nepal with trusted international employers across the GCC and Malaysia.',
  companyIntro:
    'As a premier Manpower Solutions Company, Dikshya Overseas specializes in sourcing and deploying highly skilled professionals to clients worldwide. With a rich legacy of industry experience and flawless service execution, we prioritize building long-term relationships by consistently meeting our service commitments.',
  companyDetail:
    'Our success is driven by accurate planning and execution, thorough market analysis, a dedicated team effort, state-of-the-art infrastructure, and highly skilled personnel. We are dedicated to exceeding client expectations through our unwavering commitment to quality and excellence in manpower services.',
  whyClosing:
    'Choose Dikshya Overseas for reliable, efficient, and innovative manpower solutions that drive success.',
  address: 'Next to Yeti Airlines, Tilganga Marg, Airport, Kathmandu 44600, Nepal',
  registeredAddress: 'Ward No. 9, Sinamangal, Kathmandu Metropolitan City, Kathmandu',
  shortAddress: 'Tilganga Marg, Sinamangal, Kathmandu',
  mapsPlusCode: 'P942+6F Kathmandu',
  phone: '+977 1 5921232',
  phoneHref: 'tel:+97715921232',
  email: 'info@dikshyaoverseas.com',
  emailHref: 'mailto:info@dikshyaoverseas.com',
  website: 'https://www.dikshyaoverseas.com/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dikshya+Overseas+Pvt.+Ltd.,+Tilganga+Marg,+Kathmandu&query_place_id=ChIJ_6R9XgAZ6zkRSzVCHLOKXDo',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=27.7055678,85.3511611+(Dikshya+Overseas+Pvt.+Ltd.)&t=&z=17&ie=UTF8&iwloc=B&output=embed',
  registrationNo: '334010/080/081',
  panNo: '621114780',
  licenceNo: '1691/080/081',
  mission:
    'Our mission at Dikshya Overseas is to provide unmatched recruitment solutions, enhancing our clients’ productivity and profitability across multiple countries.',
  vision:
    'Our vision at Dikshya Overseas is to be globally recognized as an impactful, efficient, and innovative Human Resources Consulting Partner.',
  valuesText:
    'At Dikshya Overseas, we value integrity, excellence, collaboration, innovation, growth, and sustainability, creating a productive environment for our clients and employees.',
  coreValues: [
    'Integrity',
    'Excellence',
    'Collaboration',
    'Innovation',
    'Growth',
    'Sustainability',
  ],
  chairperson: 'Ms. Dikshya Thapaliya',
  chairpersonRole: 'Chairperson',
  headquartersCoords: [85.324, 27.7172] as [number, number],
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/dikshya-thapaliya-54541a144/', label: 'LinkedIn' },
    { name: 'Website', href: 'https://www.dikshyaoverseas.com/', label: 'Official Site' },
  ],
};

export const LEADERSHIP_TEAM: LeaderMember[] = [
  {
    id: 'dikshya-thapaliya',
    name: 'Dikshya Thapaliya',
    role: 'Chairperson',
    image: '/team/dikshya.jpg',
    linkedin: 'https://www.linkedin.com/in/dikshya-thapaliya-54541a144/',
  },
  {
    id: 'mahmoud-abdel-jaber',
    name: 'Mahmoud Abdel Jaber',
    role: 'Chief Operating Officer',
    image: '/team/mahmoud.jpg',
  },
  {
    id: 'chiranjivee-karn',
    name: 'Chiranjivee Karn',
    role: 'Operation Head',
    image: '/team/chiranjivee.jpg',
    linkedin: 'https://www.linkedin.com/in/chiranjivi-karn-5b660bb7/',
  },
  {
    id: 'sanam-ditha',
    name: 'Sanam Ditha',
    role: 'Human Resource Head',
    image: '/team/sanam.jpg',
  },
];

export const OFFICIAL_CERTIFICATES: OfficialCertificate[] = [
  {
    id: 'company-registration',
    title: 'Company Incorporation Certificate',
    authority: 'Office of the Company Registrar · Ministry of Industry, Commerce & Supplies',
    numberLabel: 'Registration No.',
    number: '334010/080/081',
    issuedDate: 'April 10, 2024',
    image: '/certificates/registration.jpg',
  },
  {
    id: 'pan-registration',
    title: 'PAN Registration Certificate',
    authority: 'Inland Revenue Office Battisputali · Ministry of Finance',
    numberLabel: 'PAN No.',
    number: '621114780',
    issuedDate: 'May 2, 2024',
    image: '/certificates/pan.jpg',
  },
  {
    id: 'foreign-employment-licence',
    title: 'Foreign Employment Business Licence',
    authority: 'Department of Foreign Employment · Ministry of Labour, Employment & Social Security',
    numberLabel: 'Licence No.',
    number: '1691/080/081',
    issuedDate: 'June 20, 2024',
    image: '/certificates/license.jpg',
  },
];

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
    headline: 'This is where Dikshya Overseas steps in as your ideal recruitment partner.',
    description:
      'Our services aren’t just solutions; they’re transformations. We deliver tailored end-to-end recruitment that streamlines hiring, aligns hard and soft skills, and empowers businesses worldwide to lead their industries.',
    highlights: [
      'Efficient requisition management & tailored job description crafting',
      'Strategic management of digital recruitment platforms & career fairs',
      'Thorough resume evaluation for hard & soft skill alignment',
      'Seamless interviews, background checks & compensation benchmarking',
    ],
    subItems: [
      {
        title: 'Executive Search',
        description:
          'Dedicated headhunters identifying and recruiting exceptional leaders and executives for crucial roles.',
      },
      {
        title: 'Contract Staffing',
        description:
          'Skilled professionals on a contractual basis to scale your workforce efficiently for project-specific demands.',
      },
      {
        title: 'Talent Consulting',
        description:
          'Tailored strategies and guidance on talent acquisition, retention, and management practices.',
      },
      {
        title: 'Diversity & Inclusion Initiatives',
        description:
          'Prioritizing diverse and inclusive workforces bringing a wealth of perspectives and experience.',
      },
      {
        title: 'Campus Recruitment',
        description:
          'Collaborating with educational institutions to attract innovative thinkers and future leaders.',
      },
      {
        title: 'Global Talent Acquisition',
        description:
          'Leveraging our network to connect businesses with top-tier talent matched to unique requirements.',
      },
    ],
    image: '/images/service-recruitment.jpg',
    imageAlt: 'Executive recruitment consultation in a sunlit modern glass boardroom',
  },
  {
    id: 'talent-sourcing',
    number: '02',
    slug: 'talent-sourcing-acquisition',
    eyebrow: 'SERVICE 02',
    title: 'Talent Sourcing & Acquisition',
    headline: 'Where Exceptional Talent Meets Global Opportunities.',
    description:
      'Combining our maintained candidate database, multi-channel digital outreach, sub-agency networks across Nepal, and remote-area empowerment campaigns to source dedicated talent across 14 industries.',
    highlights: [
      'Existing DO data bank of vetted, loyal waiting candidates',
      'Active LinkedIn, Twitter & Facebook targeted outreach campaigns',
      'Industry job portals, university outreach & referral programs',
      'Sub-agency partnerships & remote-area recruitment campaigns across Nepal',
    ],
    subItems: [
      {
        title: 'Existing Data Bank',
        description:
          'Extending opportunities first to qualified individuals maintained in our active candidate database.',
      },
      {
        title: 'Leveraging Social Media',
        description:
          'Targeted campaigns and sponsored posts across LinkedIn, Twitter, and Facebook.',
      },
      {
        title: 'Strategic Banner Advertising',
        description:
          'High-visibility placements across industry job portals, career websites, and online forums.',
      },
      {
        title: 'University Outreach',
        description:
          'Strong ties with top universities for career fairs, campus drives, and internships.',
      },
      {
        title: 'Assistance from Sub-Agencies',
        description:
          'Collaborating with trusted sub-agencies across Nepal to reach high-caliber candidates.',
      },
      {
        title: 'Campaigns to Remote Areas',
        description:
          'Actively engaging remote communities to inform and empower candidates with global career options.',
      },
      {
        title: 'Employee Referral Program',
        description:
          'Encouraging employees to refer exceptional talent from their trusted professional networks.',
      },
    ],
    image: '/images/service-talent.jpg',
    imageAlt: 'Skilled international professionals across engineering, technical, and hospitality fields',
  },
  {
    id: 'training-hub',
    number: '03',
    slug: 'entry-to-training-hub',
    eyebrow: 'SERVICE 03',
    title: 'Entry to Training Hub',
    headline: 'Talent development is a continuous journey.',
    description:
      'Our Training Hub nurtures and enhances candidate capabilities, equipping professionals with practical hands-on expertise, certifications, and workplace readiness required to excel in today’s dynamic global workforce.',
    highlights: [
      'Industry-tailored technical, soft skills & leadership programs',
      'Preparation for recognized professional certifications',
      'Customized corporate training aligned to client processes',
      'Career guidance, mentorship & flexible blended learning',
    ],
    subItems: [
      {
        title: 'Comprehensive Skills Development',
        description:
          'Hands-on technical, soft skills, and leadership sessions tailored to specific industries and job roles.',
      },
      {
        title: 'Professional Certification Courses',
        description:
          'Preparation with renowned certification bodies to boost candidate credibility and marketability.',
      },
      {
        title: 'Customized Corporate Training',
        description:
          'Training designed jointly with employers to match unique business objectives and workflows.',
      },
      {
        title: 'Career Guidance & Mentorship',
        description:
          'Personalized counseling helping candidates set clear goals and actionable development plans.',
      },
      {
        title: 'Online & Blended Learning',
        description:
          'Flexible upskilling and reskilling options allowing candidates to progress at their own pace.',
      },
    ],
    image: '/images/service-training.jpg',
    imageAlt: 'Technical instructor training skilled specialists in a clean modern training hub',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction',
    name: 'Construction and Contracting',
    category: 'Infrastructure',
    description: 'Civil, structural, finishing, and heavy infrastructure professionals for international projects.',
    overview:
      'Dikshya Overseas supplies dependable civil, structural, MEP, and finishing teams for commercial towers, transport corridors, industrial plants, and urban infrastructure projects across the GCC. From site mobilization planning to practical trade testing in Kathmandu, every candidate is screened for hands-on project capability, blueprint reading, and safe site conduct before departure.',
    keyRoles: [
      'Civil & Site Engineers',
      'Masons & Tile Fixers',
      'Steel Fixers & Shutterers',
      'Carpenters & Painters',
      'Electricians & Plumbers',
      'Scaffolders & Riggers',
      'Heavy Equipment Operators',
      'Safety Officers (HSE)',
    ],
    readinessPoints: [
      'Hands-on practical trade testing tailored to employer BOQ and site standards.',
      'Verification of prior GCC or large-scale commercial construction experience.',
      'Pre-departure occupational safety and working-at-heights orientation.',
      'Medical fitness examination, police clearance, and labour documentation.',
    ],
    marketIds: ['saudi-arabia', 'uae', 'qatar', 'bahrain', 'kuwait'],
    image: '/images/ind-construction.jpg',
    span: 'wide',
  },
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    category: 'Energy',
    description: 'Specialized technical personnel supporting refinery, petrochemical, and energy operations.',
    overview:
      'Energy, refinery, and petrochemical operations demand disciplined technicians who respect strict permit-to-work systems and industrial safety protocols. We recruit skilled mechanical, piping, electrical, instrumentation, and shutdown crews prepared to support upstream, midstream, and downstream facilities reliably under demanding project timelines.',
    keyRoles: [
      'Pipe Fitters & Fabricators',
      '6G & TIG/MIG Welders',
      'Instrumentation Technicians',
      'Mechanical Fitters & Millwrights',
      'Scaffolders & Insulators',
      'Permit & HSE Coordinators',
      'Rotating Equipment Mechanics',
      'Plant Operators',
    ],
    readinessPoints: [
      'Technical trade verification aligned with refinery and petrochemical workflows.',
      'Safety culture screening focused on LOTO, confined space, and hazard awareness.',
      'Prior shutdown, turnaround, and plant maintenance experience checks.',
      'Complete medical screening, clearance verification, and visa coordination.',
    ],
    marketIds: ['saudi-arabia', 'kuwait', 'qatar', 'oman', 'uae'],
    image: '/images/ind-oil-gas.jpg',
    span: 'tall',
  },
  {
    id: 'transport',
    name: 'Transport',
    category: 'Mobility',
    description: 'Licensed commercial drivers, fleet coordinators, and transport logistics teams.',
    overview:
      'Reliable ground mobility keeps ports, construction sites, retail networks, and passenger services running on schedule. We recruit disciplined commercial drivers, heavy-vehicle operators, dispatchers, and workshop mechanics with verified driving records, route awareness, and defensive driving mindset for international fleets.',
    keyRoles: [
      'Heavy Trailer & Truck Drivers',
      'Light Vehicle & Delivery Drivers',
      'Bus & Coach Drivers',
      'Forklift & Reach Truck Operators',
      'Fleet Dispatch Coordinators',
      'Automotive & Diesel Mechanics',
      'Transport Supervisors',
      'Loaders & Route Assistants',
    ],
    readinessPoints: [
      'License category verification and prior commercial/GCC driving record review.',
      'Defensive driving, traffic law, and road safety pre-departure briefing.',
      'Vision, reaction, and occupational medical fitness assessments.',
      'Documentation coordination for host-country license conversion readiness.',
    ],
    marketIds: ['saudi-arabia', 'uae', 'kuwait', 'qatar', 'oman'],
    image: '/images/ind-transport.jpg',
    span: 'standard',
  },
  {
    id: 'shipping',
    name: 'Shipping',
    category: 'Maritime',
    description: 'Port operations, cargo handling, and maritime logistics support personnel.',
    overview:
      'Ports, freight terminals, and maritime service hubs depend on coordinated teams capable of operating around strict vessel turnaround windows. Dikshya Overseas connects shipping lines, stevedoring contractors, and terminal operators with vetted gantry crews, cargo handlers, yard coordinators, and marine maintenance personnel.',
    keyRoles: [
      'Port & Stevedoring Crew',
      'Cargo & Container Tally Clerks',
      'Marine Fitters & Electricians',
      'Crane & Yard Equipment Operators',
      'Riggers & Signalmen',
      'Shipping Documentation Clerks',
      'Freight Terminal Supervisors',
      'Deck & Engine Support Staff',
    ],
    readinessPoints: [
      'Experience verification in container terminals, cargo yards, or port logistics.',
      'Safety orientation covering heavy lifting, crane zones, and dock protocols.',
      'Shift-readiness screening for continuous 24/7 port operations.',
      'Complete medical fitness, police clearance, and deployment documentation.',
    ],
    marketIds: ['bahrain', 'oman', 'uae', 'saudi-arabia', 'qatar'],
    image: '/images/ind-shipping.jpg',
    span: 'standard',
  },
  {
    id: 'health-sector',
    name: 'Health Sector',
    category: 'Healthcare',
    description: 'Support staff and care professionals serving modern hospitals and medical centers.',
    overview:
      'Hospitals, specialty clinics, and healthcare facilities require compassionate, hygienic, and detail-oriented personnel who uphold patient comfort and infection-control standards. We recruit allied care workers, hospital support teams, patient-transport aides, and clinical housekeeping professionals thoroughly vetted for reliability and service ethics.',
    keyRoles: [
      'Patient Care Assistants',
      'Hospital Ward Attendants',
      'Clinical Housekeeping Staff',
      'CSSD & Sterilization Assistants',
      'Biomedical Support Technicians',
      'Patient Transport & Porters',
      'Reception & Clinic Coordinators',
      'Dietary & Kitchen Support Staff',
    ],
    readinessPoints: [
      'Credential, reference, and prior hospital or clinical setting verification.',
      'Orientation on patient privacy, hygiene, and infection-prevention practices.',
      'Comprehensive medical screening tailored to healthcare facility requirements.',
      'Communication and empathy assessment for multicultural patient environments.',
    ],
    marketIds: ['kuwait', 'saudi-arabia', 'uae', 'qatar', 'oman'],
    image: '/images/ind-healthcare.jpg',
    span: 'wide',
  },
  {
    id: 'operation-maintenance',
    name: 'Operation & Maintenance',
    category: 'Engineering',
    description: 'HVAC, electrical, mechanical, and preventive plant maintenance specialists.',
    overview:
      'Sustaining uptime across power plants, commercial complexes, airports, hospitals, and industrial estates requires proactive preventive and corrective maintenance teams. Our recruitment process identifies practical multi-skilled technicians experienced in troubleshooting, CMMS reporting, and day-to-day asset care.',
    keyRoles: [
      'HVAC & Chiller Technicians',
      'Industrial & Building Electricians',
      'Mechanical Maintenance Technicians',
      'Plumbers & BMS Operators',
      'Generator & Pump Technicians',
      'ELV & Fire Alarm Technicians',
      'Multi-Trade Handymen',
      'O&M Supervisors & Planners',
    ],
    readinessPoints: [
      'Practical troubleshooting checks for electrical, HVAC, and mechanical systems.',
      'Review of preventive maintenance schedules and tool-handling familiarity.',
      'Safety orientation covering electrical isolation and PPE compliance.',
      'Pre-departure documentation, medical clearance, and employer onboarding alignment.',
    ],
    marketIds: ['saudi-arabia', 'bahrain', 'oman', 'kuwait', 'qatar'],
    image: '/images/service-training.jpg',
    span: 'standard',
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    category: 'Services',
    description: 'Guest relations, culinary, housekeeping, and food & beverage teams for luxury brands.',
    overview:
      'Trusted by international hotel brands and food & beverage groups, Dikshya Overseas sources polished, service-driven professionals who represent guest-facing standards with warmth and professionalism. Every candidate is evaluated for grooming, communication, teamwork, and brand-service aptitude across front-of-house and back-of-house departments.',
    keyRoles: [
      'Front Office & Guest Relations',
      'Waiters, Waitresses & Baristas',
      'Commis, Demi & Chef de Partie',
      'Housekeeping & Room Attendants',
      'Stewards & Kitchen Helpers',
      'Concierge & Bell Attendants',
      'Laundry & Valet Technicians',
      'F&B Supervisors & Restaurant Staff',
    ],
    readinessPoints: [
      'Structured hospitality interviews assessing communication and service etiquette.',
      'Food safety, personal hygiene, and HACCP awareness orientation.',
      'Culinary trade tests coordinated directly with client executive chefs.',
      'Cultural readiness briefing for international luxury guest expectations.',
    ],
    marketIds: ['saudi-arabia', 'uae', 'oman', 'bahrain', 'qatar'],
    image: '/images/ind-hospitality.jpg',
    span: 'standard',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    category: 'Industrial',
    description: 'Production operators, quality inspectors, and technical assembly specialists.',
    overview:
      'Industrial factories, fabrication workshops, and automated production lines rely on accurate, safety-minded operators who sustain output quality across shifts. We supply production workers, CNC machinists, quality inspectors, and maintenance crews trained to follow standard operating procedures efficiently.',
    keyRoles: [
      'CNC & Machine Operators',
      'Assembly Line Technicians',
      'Quality Control Inspectors',
      'Fabricators & Welders',
      'Tool & Die Assistants',
      'Packaging Line Operators',
      'Factory Storekeepers',
      'Production Line Supervisors',
    ],
    readinessPoints: [
      'Manual dexterity, technical reading, and SOP adherence assessment.',
      'Quality control awareness and shift-work adaptability screening.',
      'Factory safety induction covering machinery guards and PPE discipline.',
      'Complete medical fitness, police verification, and labour approval handling.',
    ],
    marketIds: ['malaysia', 'oman', 'bahrain', 'saudi-arabia', 'uae'],
    image: '/images/ind-manufacturing.jpg',
    span: 'standard',
  },
  {
    id: 'security-guards',
    name: 'Security Guards',
    category: 'Protection',
    description: 'Disciplined, vetted security personnel for commercial, residential, and corporate sites.',
    overview:
      'Protecting commercial towers, residential communities, industrial plants, airports, and hospitality venues starts with trustworthy, alert, and well-trained personnel. Dikshya Overseas conducts strict background screening, physical fitness checks, and communication evaluations to deliver disciplined security teams ready for licensing and site induction.',
    keyRoles: [
      'Commercial Site Security Guards',
      'Corporate Lobby Officers',
      'CCTV & Control Room Operators',
      'Industrial Gate & Access Staff',
      'Residential Community Guards',
      'Event & Crowd Control Personnel',
      'Female Security Officers',
      'Security Shift Supervisors',
    ],
    readinessPoints: [
      'Strict police clearance, character reference, and identity background checks.',
      'Physical fitness, height/grooming, and alertness screening per client specs.',
      'English communication and incident-reporting evaluation.',
      'Orientation on visitor access control, emergency response, and de-escalation.',
    ],
    marketIds: ['qatar', 'uae', 'bahrain', 'saudi-arabia', 'kuwait'],
    image: '/images/ind-security.jpg',
    span: 'standard',
  },
  {
    id: 'facility-management',
    name: 'Facility Management',
    category: 'Built Environment',
    description: 'Integrated building upkeep, technical upkeep, and corporate environment teams.',
    overview:
      'Modern towers, campuses, malls, and residential districts require coordinated soft-services and hard-services teams to preserve asset value and occupant comfort. We supply reliable cleaners, landscape crews, janitors, and building technicians trained in organized service schedules and client-facing professionalism.',
    keyRoles: [
      'Hard-Services MEP Technicians',
      'Commercial & Office Cleaners',
      'Facade & High-Rise Cleaners',
      'Pest Control Technicians',
      'Gardeners & Landscape Crews',
      'Housekeeping Supervisors',
      'Waste & Recycling Handlers',
      'Helpdesk & Soft-Service Coordinators',
    ],
    readinessPoints: [
      'Service-quality screening across both hard technical and soft cleaning services.',
      'Safe chemical handling, equipment care, and housekeeping workflow briefing.',
      'Grooming and workplace etiquette alignment for corporate/residential sites.',
      'Full medical clearance and timely visa/labour processing.',
    ],
    marketIds: ['uae', 'qatar', 'saudi-arabia', 'bahrain', 'oman'],
    image: '/images/ind-facility.jpg',
    span: 'standard',
  },
  {
    id: 'mining',
    name: 'Mining',
    category: 'Resources',
    description: 'Skilled operators and safety-conscious crews for resource extraction operations.',
    overview:
      'Quarrying, aggregate processing, and resource extraction environments require resilient crews who operate heavy machinery and maintain uncompromising field safety standards. We recruit experienced operators, drillers, mechanics, and pit-support workers prepared for remote site life and disciplined shift rotations.',
    keyRoles: [
      'Haul Truck & Dumper Operators',
      'Excavator & Loader Operators',
      'Crusher & Plant Operators',
      'Drilling & Quarry Support Crews',
      'Heavy Earthmoving Mechanics',
      'Welders & Bucket Repair Techs',
      'Site Survey Assistants',
      'Quarry Safety & Flagging Staff',
    ],
    readinessPoints: [
      'Prior heavy equipment, quarry, or earthmoving project verification.',
      'Stamina and medical fitness screening suited for remote outdoor worksites.',
      'Safety orientation on heavy haulage zones, dust protection, and PPE.',
      'Structured mobilization planning aligned with client site camp rotations.',
    ],
    marketIds: ['saudi-arabia', 'oman', 'kuwait', 'uae'],
    image: '/images/ind-mining.jpg',
    span: 'standard',
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    category: 'Agri-Tech',
    description: 'Modern greenhouse, cultivation, and commercial agricultural workforce support.',
    overview:
      'Commercial farms, hydroponic greenhouses, and food-security enterprises rely on patient, hardworking agricultural teams familiar with crop cycles, irrigation, and post-harvest handling. We recruit dedicated farm workers, greenhouse technicians, and landscape specialists prepared to maintain high yields sustainably.',
    keyRoles: [
      'Greenhouse & Hydroponic Crew',
      'Crop Cultivation Workers',
      'Drip Irrigation Technicians',
      'Harvesting & Grading Staff',
      'Nursery & Landscaping Workers',
      'Dairy & Livestock Farm Hands',
      'Cold-Storage & Packing Crew',
      'Farm Equipment Assistants',
    ],
    readinessPoints: [
      'Practical background screening for farming, greenhouse, or nursery work.',
      'Orientation on irrigation care, crop hygiene, and heat-safety practices.',
      'Physical readiness checks for active outdoor and greenhouse environments.',
      'Complete documentation, medical clearance, and travel coordination.',
    ],
    marketIds: ['malaysia', 'saudi-arabia', 'oman', 'uae'],
    image: '/images/ind-agriculture.jpg',
    span: 'standard',
  },
  {
    id: 'fmcg',
    name: 'FMCG',
    category: 'Consumer Goods',
    description: 'Supply chain, warehousing, packaging, and fast-moving consumer goods teams.',
    overview:
      'Supermarkets, food processors, bakeries, and consumer-goods distributors depend on fast, accurate teams to keep shelves stocked and quality consistent. Dikshya Overseas serves major retail and food-production groups with warehouse pickers, merchandisers, packaging crews, bakery assistants, and distribution staff.',
    keyRoles: [
      'Warehouse Pickers & Packers',
      'Retail Store Assistants & Cashiers',
      'Merchandisers & Stockers',
      'Food Production & Bakery Crew',
      'Cold-Chain Logistics Staff',
      'Forklift & Pallet Jack Operators',
      'Inventory & Dispatch Clerks',
      'Delivery Helpers & Van Sales',
    ],
    readinessPoints: [
      'Food-handling hygiene and warehouse safety screening prior to selection.',
      'Accuracy, counting, and fast-paced order-fulfillment evaluation.',
      'Experience checks across supermarkets, food plants, or distribution hubs.',
      'Pre-departure medical clearance and seamless deployment scheduling.',
    ],
    marketIds: ['saudi-arabia', 'uae', 'malaysia', 'bahrain', 'kuwait'],
    image: '/images/ind-fmcg.jpg',
    span: 'standard',
  },
  {
    id: 'other-industries',
    name: 'Others',
    category: 'Custom Staffing',
    description: 'Tailored cross-sector talent solutions shaped around specialized client requirements.',
    overview:
      'Not every recruitment mandate fits neatly into a single category. When clients need niche technicians, seasonal project teams, administrative support, aviation ground staff, or emerging-sector roles, Dikshya Overseas builds a customized sourcing, screening, and deployment campaign tailored strictly to the employer’s job descriptions and timelines.',
    keyRoles: [
      'Administrative & Office Support',
      'Sales & Customer Service Teams',
      'Aviation Ground & Cargo Crew',
      'IT & Telecom Field Technicians',
      'Cleaning & Support Services',
      'Textile & Garment Operators',
      'Automotive Service Technicians',
      'Custom Project-Based Roles',
    ],
    readinessPoints: [
      'Dedicated role-profiling consultation to define exact candidate criteria.',
      'Targeted multi-channel sourcing from our active database and new outreach.',
      'Client-led online or in-person interviews scheduled from Kathmandu.',
      'End-to-end compliance, orientation, visa stamping, and post-deployment care.',
    ],
    marketIds: ['saudi-arabia', 'uae', 'qatar', 'oman', 'bahrain', 'kuwait', 'malaysia'],
    image: '/images/service-talent.jpg',
    span: 'standard',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'saudi-arabia',
    isoNumeric: '682',
    name: 'Saudi Arabia',
    shortName: 'Saudi Arabia',
    capital: 'Riyadh',
    coordinates: [46.6753, 24.7136],
    regionLabel: 'Gulf Cooperation Council · 38+ Clients',
    description:
      'Our largest partner network across the Kingdom—spanning hospitality (Hilton, Crowne Plaza, InterContinental), food & retail, contracting, logistics, and industrial maintenance.',
    keySectors: ['Construction & Contracting', 'Hospitality', 'FMCG', 'Operation & Maintenance'],
    image: '/images/dest-saudi.jpg',
  },
  {
    id: 'bahrain',
    isoNumeric: '048',
    name: 'Bahrain',
    shortName: 'Bahrain',
    capital: 'Manama',
    coordinates: [50.5577, 26.0667],
    regionLabel: 'Gulf Cooperation Council · 7+ Clients',
    description:
      'Established partnerships with leading engineering, contracting, industrial, and security employers across Manama and Bahrain’s commercial corridors.',
    keySectors: ['Construction & Contracting', 'Security Guards', 'Operation & Maintenance', 'Manufacturing'],
    image: '/images/hero-airport.jpg',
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
      'Connecting skilled professionals with reputable employers in construction, hospitality, food production, security, and facility management across the UAE.',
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
      'Providing reliable manpower solutions for coastal hospitality, energy projects, maritime shipping, and commercial operations in Oman.',
    keySectors: ['Hospitality', 'Oil & Gas', 'Shipping', 'Operation & Maintenance'],
    image: '/images/ind-shipping.jpg',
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
    image: '/images/ind-oil-gas.jpg',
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
      'Building dependable talent pipelines supporting civil contracting, energy operations, integrated facility management, and corporate security.',
    keySectors: ['Construction & Contracting', 'Oil & Gas', 'Facility Management', 'Security Guards'],
    image: '/images/cta-skyline.jpg',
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
      'Supporting disciplined workforce needs across modern manufacturing plants, FMCG logistics, agriculture, and commercial security services.',
    keySectors: ['Manufacturing', 'FMCG', 'Security Guards', 'Agriculture'],
    image: '/images/hero-engineering.jpg',
  },
];

// 6-Step Recruitment Process
export const RECRUITMENT_PROCESS: ProcessStage[] = [
  {
    step: '01',
    subtitle: 'Initial Consultation',
    title: 'Client Consultation & Requirement Analysis',
    description:
      'Clients contact Dikshya Overseas to discuss their workforce requirements. Our team arranges meetings to understand job roles, qualifications, skills and recruitment needs.',
  },
  {
    step: '02',
    subtitle: 'Recruitment',
    title: 'Talent Sourcing & Screening',
    description:
      'We search our existing database and advertise vacancies to attract qualified candidates. Applications are carefully reviewed and shortlisted according to client requirements.',
  },
  {
    step: '03',
    subtitle: 'Selection',
    title: 'Interview & Skill Assessment',
    description:
      'Shortlisted candidates participate in client interviews and practical trade tests to evaluate their qualifications, experience and job-specific skills.',
  },
  {
    step: '04',
    subtitle: 'Preparation',
    title: 'Orientation & Medical Clearance',
    description:
      'Selected candidates receive pre-departure orientation covering workplace expectations, compensation, benefits and destination-country regulations, followed by medical examinations and police clearance.',
  },
  {
    step: '05',
    subtitle: 'Documentation',
    title: 'Visa Processing & Labour Approval',
    description:
      'Our team coordinates the required visa and work permit documentation and completes the necessary labour approval procedures for overseas employment.',
  },
  {
    step: '06',
    subtitle: 'Deployment & Support',
    title: 'Departure & Post-Deployment Support',
    description:
      'Once all procedures are completed, candidates depart for their overseas employment. We continue providing support and coordination to both clients and candidates after deployment.',
  },
];

// Official 10 "Why Dikshya Overseas?" pillars from dikshyaoverseas.com/why-us/
export const WHY_PILLARS: PillarItem[] = [
  {
    id: 'expertise',
    number: '01',
    title: 'Expertise & Experience',
    description:
      'Driven by seasoned HR professionals with deep expertise and over a decade of cumulative recruitment sector experience.',
  },
  {
    id: 'innovative',
    number: '02',
    title: 'Innovative Solutions',
    description:
      'Modern, efficient recruitment workflows and digital sourcing methods tailored to evolving global labor demands.',
  },
  {
    id: 'network',
    number: '03',
    title: 'Wide Network Throughout Nepal',
    description:
      'Broad reach combining our central database, trusted sub-agencies, university outreach, and remote-area campaigns.',
  },
  {
    id: 'team',
    number: '04',
    title: 'Professional Team',
    description:
      'An extensively trained, dynamic team handling every phase from consultation and screening to compliance.',
  },
  {
    id: 'approach',
    number: '05',
    title: 'Professional Client Approach',
    description:
      'Structured coordination and meticulous attention to every employer’s operational and cultural specifications.',
  },
  {
    id: 'timely',
    number: '06',
    title: 'Timely Deployment',
    description:
      'Disciplined documentation, medical, visa, and departure coordination keeping project mobilization on schedule.',
  },
  {
    id: 'troubleshooting',
    number: '07',
    title: 'Proactive Troubleshooting',
    description:
      'Dedicated problem-solving both during the hiring phase and throughout the post-deployment contract period.',
  },
  {
    id: 'commitment',
    number: '08',
    title: 'Long-Term Commitment',
    description:
      'Standing by our responsibilities to both partner organizations and deployed candidates well beyond departure.',
  },
  {
    id: 'satisfaction',
    number: '09',
    title: '95% Client Satisfaction',
    description:
      'Achieving a remarkable 95% satisfaction rate among our clientele through consistent quality and communication.',
  },
  {
    id: 'pricing',
    number: '10',
    title: 'Transparent Pricing — No Hidden Cost',
    description:
      'What you see is what you pay. Clear, ethical compliance and complete financial transparency across every engagement.',
  },
];

// Official counter values published on dikshyaoverseas.com homepage & /why-us/
export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'satisfaction',
    value: 94.29,
    suffix: '%',
    display: '94.29%',
    label: 'Client Satisfaction Rate',
    note: 'Partner retention & feedback score',
  },
  {
    id: 'countries',
    value: 6,
    suffix: '',
    display: '06',
    label: 'Countries Served',
    note: 'GCC & regional corridors',
  },
  {
    id: 'team-strength',
    value: 52,
    suffix: '+',
    display: '52+',
    label: 'Strength of Team',
    note: 'Dedicated recruitment specialists',
  },
  {
    id: 'clients',
    value: 1250,
    suffix: '+',
    display: '1,250+',
    label: 'Satisfied Clients',
    note: 'Partner organizations served',
  },
  {
    id: 'deployed',
    value: 52480,
    suffix: '+',
    display: '52,480+',
    label: 'Personnel Deployed',
    note: 'Professionals placed internationally',
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'UCC Holding', country: 'Bahrain', image: '/clients/ucc.png', website: 'https://ucc-bh.com' },
  { name: 'KAR Group', country: 'Bahrain', image: '/clients/kar-group.png', website: 'https://www.kar-group.com' },
  { name: 'EMCO', country: 'Bahrain', image: '/clients/emco.png', website: 'https://www.emco.com.bh' },
  { name: 'COMSIP', country: 'Bahrain', image: '/clients/comsip.png', website: 'https://www.comsip.com.bh' },
  { name: 'Barsco Security', country: 'Bahrain', image: '/clients/barsco.jpg', website: 'https://www.batsco.net' },
  { name: 'Al Enma', country: 'Bahrain', image: '/clients/al-enma.png', website: 'https://enma-bh.com' },
  { name: 'Yaumi International Bakeries', country: 'UAE', image: '/clients/yaumi.png', website: 'https://yaumi.com' },
  { name: 'Ramee Group', country: 'Oman', image: '/clients/ramee.png', website: 'https://www.rameehotels.com' },
  { name: 'Hilton Hotel KSA', country: 'Saudi Arabia', image: '/clients/hilton.svg', website: 'https://www.hilton.com/en/locations/saudi-arabia/' },
  { name: 'Crowne Plaza KSA', country: 'Saudi Arabia', image: '/clients/crowne-plaza.svg', website: 'https://www.ihg.com' },
  { name: 'InterContinental KSA', country: 'Saudi Arabia', image: '/clients/intercontinental.png', website: 'https://www.ihg.com' },
  { name: 'Al-Rashed Food', country: 'Saudi Arabia', image: '/clients/al-rashed.svg', website: 'https://alrashed.com.sa' },
  { name: 'Gastronamica KSA', country: 'Saudi Arabia', image: '/clients/gastronamica.svg', website: 'https://gastronomica-me.com' },
  { name: 'Al-Jazera Supermarket', country: 'Saudi Arabia', image: '/clients/al-jazera.png', website: 'https://al-jazera.sa' },
  { name: 'Bahara Electric', country: 'Saudi Arabia', image: '/clients/bahara.png', website: 'https://bahra-electric.com' },
  { name: 'Gulf Union Food', country: 'Saudi Arabia', image: '/clients/gulf-union.png', website: 'https://gulf-union.com' },
  { name: 'Dose Cafe', country: 'Saudi Arabia', image: '/clients/dose-cafe.jpg' },
  { name: 'SMI Logistic', country: 'Saudi Arabia', image: '/clients/smi-logistic.png', website: 'https://www.smilogistics.com' },
  { name: 'Esad KSA', country: 'Saudi Arabia', image: '/clients/esad.png', website: 'https://esadservices.com' },
  { name: 'Sabek Almasa', country: 'Saudi Arabia', image: '/clients/sabek-almasa.webp', website: 'https://sabaik.net' },
  { name: 'Sanad Al-Arabia', country: 'Saudi Arabia', image: '/clients/sanad-al-arabia.jpg' },
  { name: 'Al-Fakhra', country: 'Saudi Arabia', image: '/clients/al-fakhra.jpg', website: 'https://www.alfakhera.com' },
  { name: 'ASateel', country: 'Saudi Arabia', image: '/clients/asateel.png', website: 'https://www.asateel.net' },
  { name: 'AMC', country: 'Saudi Arabia', image: '/clients/amc.jpg' },
];

export const PARTNERSHIP_REGIONS = [
  'Saudi Arabia · 38+ Corporate Partners',
  'Bahrain · Contracting & Security Leaders',
  'United Arab Emirates · Hospitality & Retail',
  'Oman · Hospitality & Industrial',
  'Kuwait · Energy & Commercial Partners',
  'Qatar · GCC Growth Corridors',
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'do-vision-2024',
    slug: 'do-vision-creating-sustainable-growth-and-opportunities-for-all',
    category: 'Blog',
    date: 'May 27, 2024',
    title: 'DO Vision: Creating Sustainable Growth and Opportunities for All',
    excerpt:
      'Exploring Vision 2030’s roadmap to economic diversification, innovation, social development, sustainability, and the growing demand for skilled international talent across the Kingdom.',
    body: [
      'In a bold and comprehensive move, Vision 2030 unveils a strategic roadmap designed to propel the Kingdom towards a vibrant and diversified economy, fostering innovation, empowering its citizens, and creating a thriving society. This ambitious initiative aims to reduce dependence on oil and pave the way for sustainable growth and prosperity.',
      'Diversifying the Economic Landscape: At the core of Vision 2030 is broadening the economic base into non-oil industries such as manufacturing, tourism, technology, and renewable energy. Supported by the Public Investment Fund (PIF), with $620 billion in assets, investments are flowing rapidly into strategic infrastructure and sustainable development projects.',
      'Fostering Innovation and Entrepreneurship: Through initiatives like Misk Innovation, startups, incubators, and investments in AI, IoT, and blockchain, the ecosystem is driving digital transformation across every major sector.',
      'Empowering Citizens and Social Development: Vision 2030 expands workforce participation, healthcare, education, recreational facilities, and world-class sustainable urban infrastructure.',
      'Embracing Sustainability: Renewable energy projects—solar and wind—alongside green construction, transportation, and smart city initiatives underscore a growing commitment to environmental responsibility.',
      'Challenges and Opportunities: One of the primary requirements is building a skilled and adaptable workforce capable of driving diversified growth. Investing in vocational training, global talent partnerships, and international collaboration unlocks immense opportunity across the region.',
      'Conclusion: By diversifying its economy, fostering innovation, and embracing sustainability, Vision 2030 paves the way for sustainable growth and prosperity—creating enduring opportunities for capable professionals and international partners.',
    ],
    image: '/images/about-story.jpg',
    featured: true,
    sections: [
      {
        paragraphs: [
          'In a bold and comprehensive move, it has unveiled the Vision 2030, a strategic roadmap designed to propel the Kingdom towards a vibrant and diversified economy, fostering innovation, empowering its citizens, and creating a thriving society. This ambitious initiative represents a pivotal shift in the nation’s trajectory, aiming to reduce its dependence on oil and pave the way for sustainable growth and prosperity.',
        ],
      },
      {
        heading: 'Diversifying the Economic Landscape',
        paragraphs: [
          'At the core of Vision 2030 lies the goal of diversifying the economy, which has historically been heavily reliant on the oil and gas sector. By broadening its economic base, the Kingdom seeks to unlock new avenues for growth, create employment opportunities, and enhance its global competitiveness.',
          'One of the key pillars of this diversification strategy is the development of non-oil industries, such as manufacturing, tourism, technology, and renewable energy. The government has implemented various initiatives to attract foreign investment, promote entrepreneurship, and nurture homegrown talent in these sectors.',
          'The establishment of the Public Investment Fund (PIF), a sovereign wealth fund with a staggering $620 billion in assets, plays a pivotal role in driving this economic transformation. The PIF is actively investing in strategic sectors, both domestically and internationally, with a focus on technology, infrastructure, and sustainable development projects.',
        ],
        bullets: [
          'Reducing dependence on oil and gas sector',
          'Developing non-oil industries: manufacturing, tourism, technology, renewable energy',
          'Attracting foreign investment and nurturing local talent',
          'Establishing Public Investment Fund (PIF) to drive economic transformation',
        ],
      },
      {
        heading: 'Fostering Innovation and Entrepreneurship',
        paragraphs: [
          'Innovation is a central theme in the Vision 2030, as the Kingdom recognizes the importance of nurturing a vibrant ecosystem that encourages creativity, technological advancements, and entrepreneurial spirit. The government has launched several initiatives to support startups, incubators, and accelerators, providing access to funding, mentorship, and networking opportunities.',
          'One notable example is the Misk Innovation Initiative, a non-profit organization dedicated to empowering the youth and fostering a culture of innovation. Through various programs, such as the Misk Grand Challenges and the Misk Global Forum, the initiative aims to cultivate a new generation of innovative thinkers and problem-solvers.',
          'Additionally, the Kingdom is investing heavily in developing its digital infrastructure, embracing emerging technologies like artificial intelligence, the Internet of Things, and blockchain. By leveraging these cutting-edge technologies, the main aim is to enhance its competitiveness, streamline processes, and drive digital transformation across various sectors.',
        ],
        bullets: [
          'Nurturing a vibrant ecosystem for creativity and innovation',
          'Supporting startups, incubators, and accelerators',
          'Initiatives like Misk Innovation and Grand Challenges',
          'Investing in digital infrastructure and emerging technologies',
        ],
      },
      {
        heading: 'Empowering Citizens and Promoting Social Development',
        paragraphs: [
          'Vision 2030 extends beyond economic objectives and places a strong emphasis on social development and the empowerment of citizens. The plan recognizes the importance of investing in human capital, promoting gender equality, and creating a vibrant and inclusive society.',
          'One of the key initiatives in this realm is the expansion of women’s rights and opportunities. The Kingdom has taken significant strides in recent years, lifting the ban on women driving, allowing them to travel without a male guardian’s permission, and increasing their participation in the workforce.',
          'Furthermore, Vision 2030 aims to enhance the quality of life for citizens by investing in healthcare, education, and recreational facilities. The development of world-class infrastructure, sustainable cities, and cultural attractions is a top priority, aiming to create a diverse and enriching environment for both citizens and visitors alike.',
        ],
        bullets: [
          'Expanding women’s rights and workforce participation',
          'Investing in healthcare, education, and recreational facilities',
          'Developing world-class infrastructure and sustainable cities',
          'Promoting a vibrant and inclusive society',
        ],
      },
      {
        heading: 'Embracing Sustainability and Environmental Responsibility',
        paragraphs: [
          'As the world grapples with the challenges of climate change and diminishing natural resources, Vision 2030 acknowledges the importance of embracing sustainability and environmental responsibility. The Kingdom is actively pursuing renewable energy projects, such as solar and wind power initiatives, to reduce its carbon footprint and diversify its energy mix.',
          'Additionally, the government has launched initiatives to promote sustainable practices in various sectors, including construction, transportation, and waste management. The development of smart cities, featuring energy-efficient buildings, integrated public transportation systems, and sustainable waste management solutions, is a key focus area.',
        ],
        bullets: [
          'Pursuing renewable energy projects (solar, wind)',
          'Promoting sustainable practices across sectors',
          'Developing smart cities with energy-efficient buildings and integrated transportation',
        ],
      },
      {
        heading: 'Challenges and Opportunities',
        paragraphs: [
          'While Vision 2030 presents numerous opportunities for growth and progress, it also faces several challenges that must be addressed to ensure its successful implementation.',
          'One of the primary challenges is the need for a skilled and adaptable workforce capable of driving innovation and contributing to the diversified economy. To address this, the Kingdom is investing in education and vocational training programs, as well as attracting talent from around the globe.',
          'Another challenge lies in the cultural shift required to embrace the changes brought about by Vision 2030. Overcoming deeply rooted societal norms and fostering an environment that encourages entrepreneurship, creativity, and social inclusivity will require sustained efforts and a gradual transformation.',
          'Despite these challenges, the opportunities presented by Vision 2030 are immense. The Kingdom’s strategic location, vast resources, and ambitious plans have the potential to position it as a hub for innovation, trade, and cultural exchange in the region and beyond.',
          'The implementation of Vision 2030 has already begun to attract foreign investment and partnerships, as global companies and investors recognize the immense potential of the market. Furthermore, the initiative has sparked a wave of entrepreneurship and innovation among the youth, who are eager to contribute to their nation’s growth and development.',
        ],
        bullets: [
          'Building a skilled and adaptable workforce',
          'Overcoming cultural barriers and fostering societal shift',
          'Attracting foreign investment and global partnerships',
          'Positioning as a regional hub for innovation and trade',
        ],
      },
      {
        heading: 'Conclusion',
        paragraphs: [
          'Vision 2030 represents a bold and transformative agenda that seeks to reshape the Kingdom’s economic, social, and environmental landscape. By diversifying its economy, fostering innovation, empowering its citizens, and embracing sustainability, it is paving the way for sustainable growth and prosperity.',
          'While the journey ahead is not without challenges, the opportunities presented by Vision 2030 are vast and exciting. As the Kingdom embarks on this ambitious path, the world watches with keen interest, eager to witness the realization of a vibrant, prosperous, and inclusive society that contributes to the global community’s progress and well-being.',
        ],
      },
    ],
  },
  {
    id: 'ethical-recruitment-framework',
    slug: 'transparent-pricing-and-compliance',
    category: 'Standards',
    date: 'Why Us',
    title: 'Transparent Pricing: What You See Is What You Pay',
    excerpt:
      'Backed by official Foreign Employment Business Licence No. 1691/080/081, Dikshya Overseas upholds complete compliance and zero hidden fees across every placement.',
    body: [
      'Dikshya Overseas Pvt. Ltd. is registered under the Office of the Company Registrar (Reg. No. 334010/080/081), PAN 621114780, and holds Foreign Employment Business Licence No. 1691/080/081 issued by the Department of Foreign Employment, Nepal.',
      'Our transparent pricing model eliminates hidden costs—giving employers and candidates clarity, confidence, and accountability from initial approach through post-deployment support.',
      'This commitment to integrity, excellence, and open communication underpins our 95% client satisfaction rate.',
    ],
    image: '/images/service-recruitment.jpg',
  },
  {
    id: 'training-readiness-hub',
    slug: 'entry-to-training-hub-workforce-readiness',
    category: 'Training Hub',
    date: 'Services',
    title: 'Preparing Tomorrow’s Workforce With the Entry to Training Hub',
    excerpt:
      'Hands-on skills development, certification preparation, customized corporate training, career mentorship, and flexible blended learning.',
    body: [
      'At Dikshya Overseas, we understand that talent development is a continuous journey. Our Training Hub equips candidates with industry-specific technical skills, soft skills, and leadership preparation.',
      'Through professional certification preparation, customized corporate training, career guidance, and online/blended learning options, candidates arrive prepared to excel in demanding international environments from day one.',
    ],
    image: '/images/service-training.jpg',
  },
];
