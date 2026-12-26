export type CareerSlug =
  | "ai-data-science"
  | "software-development"
  | "fintech"
  | "business-entrepreneurship"
  | "clean-tech"
  | "telecommunications"
  | "biotech-pharma"
  | "automotive"
  | "retail-logistics"
  | "digital-marketing"
  | "product-management"
  | "real-estate"
  | "law-legal"
  | "fashion-design"
  | "human-resources"
  | "architecture-planning"
  | "healthcare-management"
  | "hospitality-management"
  | "education-social-work"
  | "creative-arts"
  | "finance-accounting"
  | "sales-business-development"
  | "consulting"
  | "core-engineering"
  | "ux-design";

export type Cluster = "tech" | "business" | "science" | "creative";

export interface CareerConfig {
  slug: CareerSlug;
  title: string;
  shortTitle: string;
  cluster: Cluster;
  icon: string;
  description: string;
  heroDescription: string;
  stats: {
    avgSalary: string;
    /** Says whose pay it is, when that isn't the starting roles listed beside it. */
    salaryLabel?: string;
    growthRate: string;
    topRoles: string[];
  };
}

export interface ClusterConfig {
  id: Cluster;
  title: string;
  accent: string;
  accentLight: string;
  accentBg: string;
  badgeClass: string;
  borderClass: string;
  dotClass: string;
  glowClass: string;
  gradientFrom: string;
  gradientTo: string;
}

export const clusterConfigs: Record<Cluster, ClusterConfig> = {
  tech: {
    id: "tech",
    title: "Tech & Data",
    accent: "#2D5B78",
    accentLight: "#A9C0CF",
    accentBg: "#EEF3F6",
    badgeClass: "bg-blue-100 text-blue-700",
    borderClass: "border-blue-200",
    dotClass: "bg-blue-500",
    glowClass: "shadow-blue-500/20",
    gradientFrom: "from-blue-500",
    gradientTo: "to-cyan-400",
  },
  business: {
    id: "business",
    title: "Business & Commerce",
    accent: "#B97A14",
    accentLight: "#E3C589",
    accentBg: "#FBF5EA",
    badgeClass: "bg-amber-100 text-amber-700",
    borderClass: "border-amber-200",
    dotClass: "bg-amber-500",
    glowClass: "shadow-amber-500/20",
    gradientFrom: "from-amber-500",
    gradientTo: "to-orange-400",
  },
  science: {
    id: "science",
    title: "Science & Health",
    accent: "#2F6B4F",
    accentLight: "#A6C6B5",
    accentBg: "#EEF4F0",
    badgeClass: "bg-emerald-100 text-emerald-700",
    borderClass: "border-emerald-200",
    dotClass: "bg-emerald-500",
    glowClass: "shadow-emerald-500/20",
    gradientFrom: "from-emerald-500",
    gradientTo: "to-teal-400",
  },
  creative: {
    id: "creative",
    title: "People & Creative",
    accent: "#9A4A55",
    accentLight: "#D3AEB4",
    accentBg: "#F7EFF0",
    badgeClass: "bg-rose-100 text-rose-700",
    borderClass: "border-rose-200",
    dotClass: "bg-rose-500",
    glowClass: "shadow-rose-500/20",
    gradientFrom: "from-rose-500",
    gradientTo: "to-pink-400",
  },
};

export const careerConfigs: Record<CareerSlug, CareerConfig> = {
  "ai-data-science": {
    slug: "ai-data-science",
    title: "AI & Data Science",
    shortTitle: "AI & Data",
    cluster: "tech",
    icon: "\u{1F916}",
    description: "Discover key skills, degrees, and growth paths behind roles like AI Researcher, Data Analyst, and Machine Learning Engineer.",
    heroDescription: "Step into the world of AI \u2014 discover the skills, tools, and pathways that lead to some of the most exciting and highest-paying careers of the decade. From machine learning to data analytics, find out what it takes to build the future.",
    stats: { avgSalary: "$128,000", growthRate: "25%", topRoles: ["ML Engineer", "Data Scientist", "AI Product Manager"] },
  },
  "software-development": {
    slug: "software-development",
    title: "Software & App Development",
    shortTitle: "Software Dev",
    cluster: "tech",
    icon: "\u{1F4BB}",
    description: "Launch your coding career from beginner to expert. See what junior developers really do and the secrets to mastering modern app development.",
    heroDescription: "The backbone of every tech company. Learn how to break into software development, choose your specialization, and build a career that grows with technology.",
    stats: { avgSalary: "$110,000", growthRate: "22%", topRoles: ["Full-Stack Developer", "Mobile Engineer", "DevOps Engineer"] },
  },
  "fintech": {
    slug: "fintech",
    title: "FinTech",
    shortTitle: "FinTech",
    cluster: "tech",
    icon: "\u{1F4B3}",
    description: "Explore careers in digital payments, lending and fraud prevention at the apps that are changing how India pays, borrows and saves.",
    heroDescription: "Where finance meets technology. See what people at payments, lending and investing apps really do, from catching fraud to deciding who gets a loan.",
    stats: { avgSalary: "$115,000", growthRate: "20%", topRoles: ["Risk and Fraud Analyst", "Credit Analyst", "KYC and Compliance Analyst"] },
  },
  "business-entrepreneurship": {
    slug: "business-entrepreneurship",
    title: "Business Management & Entrepreneurship",
    shortTitle: "Business & Startups",
    cluster: "business",
    icon: "\u{1F4BC}",
    description: "Explore careers in business analysis, operations and startups, where you work out why numbers move and help decide what to do next.",
    heroDescription: "Whether you join a large company or a young startup, the first jobs are about solving business problems with numbers. See what business analysts, management trainees and founder's office teams really do.",
    stats: { avgSalary: "$95,000", growthRate: "15%", topRoles: ["Business Analyst", "Management Trainee", "Founder's Office Associate"] },
  },
  "clean-tech": {
    slug: "clean-tech",
    title: "Clean Tech & Green Energy",
    shortTitle: "Clean Tech",
    cluster: "science",
    icon: "\u{1F33F}",
    description: "Explore careers in solar, wind and sustainability, building the clean energy India is adding every year.",
    heroDescription: "India is adding solar and wind power fast, and every project needs engineers, analysts and people who can measure a company's emissions honestly. See what project trainees, energy analysts and sustainability analysts really do.",
    // US median pay and 2025-35 growth for environmental engineers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/architecture-and-engineering/environmental-engineers.htm
    stats: { avgSalary: "$107,110", growthRate: "6%", topRoles: ["Solar or Wind Project Trainee", "Energy Analyst", "Sustainability Analyst"] },
  },
  "telecommunications": {
    slug: "telecommunications",
    title: "Telecommunications",
    shortTitle: "Telecom",
    cluster: "tech",
    icon: "\u{1F4E1}",
    description: "Explore careers in mobile and internet networks, from the operations centre to the tower.",
    heroDescription: "Every call, video and payment on your phone travels through a telecom network. See what network engineers, RF and site engineers and field engineers really do to keep it running.",
    // US median pay and 2025-35 growth for computer network architects, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/computer-and-information-technology/computer-network-architects.htm
    stats: { avgSalary: "$134,050", growthRate: "8%", topRoles: ["Network or NOC Engineer", "RF or Site Engineer", "Telecom Field Engineer"] },
  },
  "biotech-pharma": {
    slug: "biotech-pharma",
    title: "BioTech & Pharma",
    shortTitle: "BioTech",
    cluster: "science",
    icon: "\u{1F9EC}",
    description: "Explore careers in labs, clinical trials and medicine quality, where new treatments are tested and made safely.",
    heroDescription: "Every medicine is researched, tested in trials and made under strict checks before it reaches a patient. See what research associates, clinical research coordinators and quality and regulatory teams really do.",
    // US median pay and 2025-35 growth for biological technicians, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/life-physical-and-social-science/biological-technicians.htm
    stats: { avgSalary: "$57,510", growthRate: "7%", topRoles: ["Research Associate", "Clinical Research Coordinator", "Quality or Regulatory Executive"] },
  },
  "automotive": {
    slug: "automotive",
    title: "Automotive",
    shortTitle: "Automotive",
    cluster: "science",
    icon: "\u{1F697}",
    description: "Explore careers in building cars, two-wheelers and electric vehicles, from the production line to the service centre.",
    heroDescription: "India makes millions of vehicles a year, and more of them are electric. See what graduate engineer trainees, EV engineers and quality and service engineers really do.",
    // US median pay and 2025-35 growth for industrial engineers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/architecture-and-engineering/industrial-engineers.htm
    stats: { avgSalary: "$102,440", growthRate: "12%", topRoles: ["Graduate Engineer Trainee", "EV or Powertrain Engineer Trainee", "Quality or Service Engineer"] },
  },
  "retail-logistics": {
    slug: "retail-logistics",
    title: "Retail & Logistics",
    shortTitle: "Retail & Logistics",
    cluster: "business",
    icon: "\u{1F6D2}",
    description: "Explore careers in supply chain, warehouses and stores: getting the right stock to the right place on time.",
    heroDescription: "From warehouse to doorstep, from storefront to screen. Explore careers in e-commerce operations, supply chain optimization, and the digital transformation of retail.",
    stats: { avgSalary: "$75,000", growthRate: "14%", topRoles: ["Supply Chain Executive", "Store Operations Trainee", "Demand Planning Analyst"] },
  },
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Digital + Content Marketing",
    shortTitle: "Digital Marketing",
    cluster: "business",
    icon: "\u{1F4F1}",
    description: "Master digital marketing: plan campaigns, grow brands, and develop creative skills used by marketing pros worldwide.",
    heroDescription: "Every brand needs a digital presence. Learn to master SEO, social media, content strategy, paid advertising, and the analytics that drive modern marketing decisions.",
    stats: { avgSalary: "$72,000", growthRate: "19%", topRoles: ["SEO Specialist", "Content Strategist", "Growth Marketing Manager"] },
  },
  "product-management": {
    slug: "product-management",
    title: "Product Management",
    shortTitle: "Product Management",
    cluster: "tech",
    icon: "\u{1F4CA}",
    description: "Learn what it takes to build products people love \u2014 from tech research to launch as a product manager or analyst.",
    heroDescription: "The bridge between technology, business, and users. Product managers shape what gets built and why. Learn the skills, frameworks, and career paths in this high-demand field.",
    stats: { avgSalary: "$120,000", growthRate: "21%", topRoles: ["Product Manager", "Technical PM", "Product Analyst"] },
  },
  "real-estate": {
    slug: "real-estate",
    title: "Real Estate",
    shortTitle: "Real Estate",
    cluster: "business",
    icon: "\u{1F3E0}",
    description: "Explore careers in selling, leasing, managing and valuing homes, offices and shops.",
    heroDescription: "Buying a home is the biggest purchase most families make, and companies need offices and shops that work. See what sales and leasing executives, property managers and research analysts really do.",
    // US median pay and 2025-35 growth for property, real estate and community association managers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/management/property-real-estate-and-community-association-managers.htm
    stats: { avgSalary: "$69,990", growthRate: "4%", topRoles: ["Sales or Leasing Executive", "Property or Facility Executive", "Research or Valuation Analyst"] },
  },
  "law-legal": {
    slug: "law-legal",
    title: "Law & Legal Services",
    shortTitle: "Law & Legal",
    cluster: "creative",
    icon: "\u2696\uFE0F",
    description: "Explore legal careers at law firms and inside companies: research, contracts, compliance and disputes.",
    heroDescription: "Justice, advocacy, and the rule of law. Explore diverse legal careers from corporate law and intellectual property to legal tech and public interest advocacy.",
    stats: { avgSalary: "$95,000", growthRate: "8%", topRoles: ["Junior Associate", "In-house Legal and Contracts Executive", "Legal Researcher"] },
  },
  "fashion-design": {
    slug: "fashion-design",
    title: "Fashion Design & Tech",
    shortTitle: "Fashion & Tech",
    cluster: "creative",
    icon: "\u{1F457}",
    description: "Explore careers in designing, buying and making clothes, from the first sketch to the store shelf.",
    heroDescription: "Behind every shirt in a store are people who designed it, costed it, ordered it and checked it fits. See what assistant designers, merchandisers and quality teams really do.",
    // US median pay and 2025-35 growth for fashion designers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/arts-and-design/fashion-designers.htm
    stats: { avgSalary: "$80,960", growthRate: "0%", topRoles: ["Assistant Fashion Designer", "Merchandiser or Buying Assistant", "Apparel Quality Executive"] },
  },
  "human-resources": {
    slug: "human-resources",
    title: "Human Resources",
    shortTitle: "HR",
    cluster: "creative",
    icon: "\u{1F91D}",
    description: "Explore careers in hiring, pay and looking after people at work, from your first recruiter job to running HR for a team.",
    heroDescription: "Every company needs people who can hire well, pay people right and sort out problems at work. See what HR teams really do, from finding the right candidate to explaining a payslip.",
    stats: { avgSalary: "$78,000", growthRate: "13%", topRoles: ["HR Executive", "Recruiter", "HR Operations and Payroll Executive"] },
  },
  "architecture-planning": {
    slug: "architecture-planning",
    title: "Architecture & Planning",
    shortTitle: "Architecture",
    cluster: "creative",
    icon: "\u{1F3D7}\uFE0F",
    description: "Explore careers in designing buildings and planning cities, for the people who will live and work in them.",
    heroDescription: "Good buildings and cities start with understanding the people, the climate and the rules. See what junior architects, BIM designers and planning assistants really do.",
    // US median pay and 2025-35 growth for architects, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/architecture-and-engineering/architects.htm
    stats: { avgSalary: "$99,280", growthRate: "4%", topRoles: ["Junior Architect", "Architectural or BIM Designer", "Planning Assistant"] },
  },
  "healthcare-management": {
    slug: "healthcare-management",
    title: "Healthcare Management",
    shortTitle: "Healthcare",
    cluster: "science",
    icon: "\u{1FA7A}",
    description: "Explore careers running hospitals and clinics: patient flow, billing and insurance, and keeping care safe and on time.",
    heroDescription: "Healthcare is one of the largest and most stable industries in the world. Explore careers in hospital administration, health informatics, public health, and clinical management.",
    stats: { avgSalary: "$85,000", growthRate: "17%", topRoles: ["Hospital Administration Executive", "Healthcare Operations Executive", "Medical Billing and Insurance Executive"] },
  },
  "hospitality-management": {
    slug: "hospitality-management",
    title: "Hospitality Management",
    shortTitle: "Hospitality",
    cluster: "business",
    icon: "\u{1F3E8}",
    description: "Explore careers in hotels, restaurants and events, looking after guests from check-in to the last dance.",
    heroDescription: "Hotels and events run around the clock, and every guest remembers how they were treated. See what management trainees, front office teams and event coordinators really do.",
    // US median pay and 2025-35 growth for lodging managers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/management/lodging-managers.htm
    stats: { avgSalary: "$69,250", growthRate: "4%", topRoles: ["Hotel Management Trainee", "Front Office or Guest Relations Executive", "Event Coordinator"] },
  },
  "education-social-work": {
    slug: "education-social-work",
    title: "Education & Social Work",
    shortTitle: "Education",
    cluster: "creative",
    icon: "\u{1F393}",
    description: "Explore careers in teaching and the social sector, helping children and communities learn and do better.",
    heroDescription: "Teachers and social sector workers change lives one class or family at a time. See what school teachers, NGO programme teams and edtech academic teams really do.",
    // US median pay and 2025-35 growth for social workers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/community-and-social-service/social-workers.htm
    stats: { avgSalary: "$61,780", growthRate: "6%", topRoles: ["School Teacher", "NGO Programme Associate", "Edtech Academic Associate"] },
  },
  "creative-arts": {
    slug: "creative-arts",
    title: "Creative Arts & Design",
    shortTitle: "Creative Arts",
    cluster: "creative",
    icon: "\u{1F3A8}",
    description: "Explore careers in graphic design, illustration and motion, making ideas people notice and remember.",
    heroDescription: "Every poster, ad, packet and post was designed by someone who turned a brief into something people notice. See what graphic designers, illustrators and content designers really do.",
    // US median pay and 2025-35 growth for graphic designers, BLS OOH (read 25 Dec 2026): https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm
    stats: { avgSalary: "$62,960", growthRate: "-2%", topRoles: ["Graphic Designer", "Illustrator or Motion Designer", "Content Designer"] },
  },
  "finance-accounting": {
    slug: "finance-accounting",
    title: "Finance & Accounting",
    shortTitle: "Finance",
    cluster: "business",
    icon: "\u{1F9FE}",
    description: "Explore careers in audit, accounts, tax and financial analysis, where you check the numbers companies run on.",
    heroDescription: "Every company needs people who keep its money honest and its numbers right. See what audit associates, accountants and financial analysts really do, from checking a balance sheet to building a forecast.",
    // US median pay and 2025-35 growth for accountants and auditors, BLS Occupational Outlook Handbook (read 25 Dec 2026).
    stats: { avgSalary: "$83,680", growthRate: "5%", topRoles: ["Audit Associate", "Financial Analyst", "Accounts and Tax Executive"] },
  },
  "sales-business-development": {
    slug: "sales-business-development",
    title: "Sales & Business Development",
    shortTitle: "Sales",
    cluster: "business",
    icon: "\u{1F91D}",
    description: "Explore careers in sales and business development, where you find customers, understand what they need and win their trust.",
    heroDescription: "Most companies grow only as fast as they can sell. See what sales and business development teams really do, from the first call with a customer to closing the deal.",
    // US median pay and 2025-35 growth for sales managers, BLS OOH (read 25 Dec 2026). Owner chose this over the sales reps
    // figure ($76,460, 0% growth): https://www.bls.gov/ooh/management/sales-managers.htm
    stats: { avgSalary: "$148,270", salaryLabel: "Typical pay for sales managers (US figure)", growthRate: "4%", topRoles: ["Business Development Executive", "Inside Sales Representative", "Field Sales Executive"] },
  },
  consulting: {
    slug: "consulting",
    title: "Consulting",
    shortTitle: "Consulting",
    cluster: "business",
    icon: "\u{1F9ED}",
    description: "Explore careers in consulting, where you break a client's problem into parts, find the facts and recommend what to do.",
    heroDescription: "Companies hire consultants when a problem is too big or too new to solve alone. See what analysts and associates at consulting and research firms really do, from the first case interview to the client meeting.",
    // US median pay and 2025-35 growth for management analysts, BLS OOH (read 25 Dec 2026).
    stats: { avgSalary: "$101,860", growthRate: "10%", topRoles: ["Business Analyst", "Associate Consultant", "Research Analyst"] },
  },
  "core-engineering": {
    slug: "core-engineering",
    title: "Core Engineering",
    shortTitle: "Core Engineering",
    cluster: "science",
    icon: "\u{2699}\u{FE0F}",
    description: "Explore careers in mechanical, electrical and civil engineering, designing, building and running the things around us.",
    heroDescription: "Factories, power plants, roads and buildings all need engineers who understand how things work and why they fail. See what graduate engineer trainees, design engineers and site engineers really do.",
    // US median pay and 2025-35 growth for mechanical engineers, BLS OOH (read 25 Dec 2026).
    stats: { avgSalary: "$104,110", growthRate: "11%", topRoles: ["Graduate Engineer Trainee", "Design Engineer", "Site and Production Engineer"] },
  },
  "ux-design": {
    slug: "ux-design",
    title: "UX Design",
    shortTitle: "UX Design",
    cluster: "creative",
    icon: "\u{270F}\u{FE0F}",
    description: "Explore careers in UX design, where you make apps and websites easy to use by understanding the people who use them.",
    heroDescription: "Every app you use was shaped by someone who watched people struggle with it and fixed it. See what UX designers, UI designers and UX researchers really do, from the first sketch to testing with real users.",
    // US median pay and 2025-35 growth for web and digital interface designers, BLS OOH (read 25 Dec 2026).
    stats: { avgSalary: "$104,000", growthRate: "6%", topRoles: ["UX Designer", "UI Designer", "UX Researcher"] },
  },
};

// Helper to get careers by cluster
export function getCareersByCluster(cluster: Cluster): CareerConfig[] {
  return Object.values(careerConfigs).filter((c) => c.cluster === cluster);
}

// Helper to get cluster config for a career
export function getClusterForCareer(slug: CareerSlug): ClusterConfig {
  const career = careerConfigs[slug];
  return clusterConfigs[career.cluster];
}

// All career slugs for static generation
export function getAllCareerSlugs(): CareerSlug[] {
  return Object.keys(careerConfigs) as CareerSlug[];
}
