export const WHATSAPP_NUMBER_DISPLAY = '+92 319 6674383';
export const WHATSAPP_NUMBER_RAW = '923196674383';

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Assalam-o-Alaikum, I would like information and enrollment details for the Tool Selling Master Course (20 Days Complete Professional Training).';
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(customMessage || defaultMsg)}`;
}

export const BRAND_LOGO = '/src/assets/images/brand_logo_matched_1796996451493.jpg';

export const IMAGES = {
  heroTrio: '/src/assets/images/hero_trio_greenscreen_1796996451164.jpg',
  leftInstructor: '/src/assets/images/left_instructor_render_1796994190287.jpg',
  centerInstructor: '/src/assets/images/center_instructor_render_1796994189241.jpg',
  rightInstructor: '/src/assets/images/right_instructor_render_1796994191139.jpg',
  toolsEcosystem: '/src/assets/images/digital_tools_ecosystem_1796994189048.jpg',
  entrepreneurStudio: '/src/assets/images/entrepreneur_instructor_workstation_1796995167525.jpg',
} as const;

export interface InstructorProfile {
  id: string;
  positionLabel: 'LEFT' | 'CENTER' | 'RIGHT';
  roleTitle: string;
  subtitle: string;
  image: string;
  focusAreas: string[];
  description: string;
  isMain?: boolean;
}

export const INSTRUCTORS: InstructorProfile[] = [
  {
    id: 'left-instructor',
    positionLabel: 'LEFT',
    roleTitle: 'Third Instructor',
    subtitle: 'Customer Relations, Fraud Prevention & Operations',
    image: IMAGES.leftInstructor,
    focusAreas: ['Customer Handling', 'Fraud Prevention', 'Warranty Records'],
    description:
      'Guides students through real-world buyer communication, trust-building, scam verification, and structured warranty vs. non-warranty order fulfillment.',
  },
  {
    id: 'center-instructor',
    positionLabel: 'CENTER',
    roleTitle: 'Main Course Instructor',
    subtitle: 'Lead Program Director & Business Strategy Mentor',
    image: IMAGES.centerInstructor,
    focusAreas: ['Complete Business Architecture', 'Supplier Verification', 'Profit & Scale'],
    description:
      'Leads the 20-day transformation from foundational digital tool literacy to running a structured, profitable tool-selling enterprise with weekly accountability.',
    isMain: true,
  },
  {
    id: 'right-instructor',
    positionLabel: 'RIGHT',
    roleTitle: 'Second Instructor',
    subtitle: 'Reseller Pricing, Advertising & Management Systems',
    image: IMAGES.rightInstructor,
    focusAreas: ['Reseller Pricing', 'Facebook Advertising', 'Management Website'],
    description:
      'Trains students on sustainable reseller margin planning, Facebook campaign execution, and daily bookkeeping inside the dedicated Management Website.',
  },
];

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'training'
    | 'supplier'
    | 'pricing'
    | 'profit'
    | 'customer'
    | 'fraud'
    | 'facebook'
    | 'website';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'complete-training',
    number: '01',
    title: 'Complete Business Training',
    description:
      'Structured 20-day curriculum combining business theory with live practical execution so you launch with clarity.',
    iconKey: 'training',
  },
  {
    id: 'genuine-supplier',
    number: '02',
    title: 'Genuine Supplier Finding',
    description:
      'Proven verification checklists to locate reliable wholesale providers, evaluate account stability, and avoid unreliable middlemen.',
    iconKey: 'supplier',
  },
  {
    id: 'reseller-pricing',
    number: '03',
    title: 'Reseller Pricing Strategy',
    description:
      'Calculate wholesale cost, renewal cycles, warranty buffers, and competitive retail margins that protect your profits.',
    iconKey: 'pricing',
  },
  {
    id: 'profit-loss',
    number: '04',
    title: 'Profit & Loss Management',
    description:
      'Track every rupee of investment, advertising spend, operational expense, and net profit without guesswork.',
    iconKey: 'profit',
  },
  {
    id: 'customer-handling',
    number: '05',
    title: 'Professional Customer Handling',
    description:
      'Handle pre-sale inquiries, clear warranty explanations, onboarding instructions, and after-sales support professionally.',
    iconKey: 'customer',
  },
  {
    id: 'fraud-prevention',
    number: '06',
    title: 'Fraud Prevention',
    description:
      'Identify fake payment receipts, chargeback risks, compromised supplier accounts, and social-engineering scams before losses occur.',
    iconKey: 'fraud',
  },
  {
    id: 'facebook-marketing',
    number: '07',
    title: 'Facebook Marketing & Advertising',
    description:
      'Craft high-converting tool creatives, target buyer audiences, manage ad budgets, and convert WhatsApp leads into orders.',
    iconKey: 'facebook',
  },
  {
    id: 'management-website',
    number: '08',
    title: 'Business Management Website',
    description:
      'Receive your own dedicated management portal to organize sales, customer records, expiry dates, and profit reports.',
    iconKey: 'website',
  },
];

export interface CurriculumDay {
  day: number;
  title: string;
  summary: string;
  topics: string[];
  practicalTask: string;
}

export interface CurriculumWeek {
  id: string;
  weekNumber: string;
  title: string;
  subtitle: string;
  days: CurriculumDay[];
}

export const CURRICULUM_WEEKS: CurriculumWeek[] = [
  {
    id: 'week-01',
    weekNumber: 'WEEK 01',
    title: 'BUSINESS FOUNDATION',
    subtitle: 'Understanding digital tools, market demand, and genuine supplier sourcing.',
    days: [
      {
        day: 1,
        title: 'Digital Tool Ecosystem & Business Model Overview',
        summary: 'Core structure of the digital tool-selling industry and how sustainable resellers operate.',
        topics: [
          'Understanding subscription, AI, design, productivity, and utility tools',
          'Difference between shared, private, team, and workspace tool models',
          'Roadmap of the 20-day theory and live practical training program',
        ],
        practicalTask: 'Map high-demand digital tool categories and define your starter catalog.',
      },
      {
        day: 2,
        title: 'Product Knowledge: AI, Creative & Productivity Tools',
        summary: 'Deep dive into features, plan tiers, and activation methods of top-selling tools.',
        topics: [
          'Evaluating CapCut Pro, AI writing/video labs, and creative suites',
          'Understanding plan limitations, device limits, and renewal intervals',
          'Matching the right tool tier to each customer use case',
        ],
        practicalTask: 'Prepare concise product specification sheets for 5 core tools.',
      },
      {
        day: 3,
        title: 'Genuine Supplier Finding & Market Research',
        summary: 'How to discover authentic wholesale suppliers and verify source credibility.',
        topics: [
          'Where genuine primary suppliers operate vs. multi-layer resellers',
          'Red flags of unreliable vendors and short-lived accounts',
          'Comparing wholesale pricing, replacement policies, and response speed',
        ],
        practicalTask: 'Shortlist and evaluate potential suppliers using the verification scorecard.',
      },
      {
        day: 4,
        title: 'Supplier Verification, Testing & Backup Planning',
        summary: 'Securing dependable supply lines before accepting customer payments.',
        topics: [
          'Conducting safe low-volume test purchases with new suppliers',
          'Negotiating reseller rates and clear replacement SLAs',
          'Building primary and backup supplier redundancy for uninterrupted delivery',
        ],
        practicalTask: 'Run a structured supplier reliability audit and record supplier terms.',
      },
      {
        day: 5,
        title: 'Week 01 Practical Review & Foundation Assessment',
        summary: 'Consolidating product catalogs, supplier rules, and first weekly review preparation.',
        topics: [
          'Reviewing catalog accuracy and supplier readiness',
          'Structuring weekly business reporting metrics from day one',
          'Live Q&A and preparation for Week 01 online review meeting',
        ],
        practicalTask: 'Present your verified product & supplier foundation plan.',
      },
    ],
  },
  {
    id: 'week-02',
    weekNumber: 'WEEK 02',
    title: 'PRICING, FINANCE & CUSTOMERS',
    subtitle: 'Reseller pricing math, profit & loss control, fraud defense, and client communication.',
    days: [
      {
        day: 6,
        title: 'Reseller Pricing Strategy & Margin Architecture',
        summary: 'Setting profitable, competitive prices across single tools and bundle offers.',
        topics: [
          'Calculating true cost per tool including transaction and replacement risk',
          'Warranty vs. Non-Warranty pricing tiers and value positioning',
          'Avoiding destructive price wars while staying competitive',
        ],
        practicalTask: 'Build your complete reseller price sheet with profit margins per item.',
      },
      {
        day: 7,
        title: 'Profit & Loss Management & Financial Discipline',
        summary: 'Keeping business capital separate and tracking investment, expenses, and net profit.',
        topics: [
          'Tracking Total Investment, Revenue, Expenses, Profit, and Loss',
          'Separating reinvestment capital from personal withdrawals',
          'Handling refunds, replacements, and ad costs in daily accounting',
        ],
        practicalTask: 'Configure your Profit & Loss ledger structure for daily entries.',
      },
      {
        day: 8,
        title: 'Professional Customer Handling & Trust Building',
        summary: 'Communicating clearly from first inquiry through delivery and renewal.',
        topics: [
          'Structured WhatsApp inquiry scripts that convert without sounding pushy',
          'Explaining usage rules, device limits, and warranty terms transparently',
          'Delivering activation details cleanly and handling support requests calmly',
        ],
        practicalTask: 'Role-play live customer inquiry, objection handling, and delivery messages.',
      },
      {
        day: 9,
        title: 'Fraud Prevention & Payment Verification',
        summary: 'Protecting your business against fake screenshots, scams, and supplier fraud.',
        topics: [
          'Verifying incoming bank, wallet, and transfer confirmations properly',
          'Spotting edited payment receipts and impersonation tactics',
          'Protecting account credentials and enforcing safe delivery protocols',
        ],
        practicalTask: 'Complete fraud-detection scenario drills across buyer and supplier cases.',
      },
      {
        day: 10,
        title: 'Warranty Policies, Expiry Control & Week 02 Review',
        summary: 'Managing warranty commitments cleanly so renewals become predictable revenue.',
        topics: [
          'Defining clear Warranty vs. Non-Warranty terms before sale',
          'Tracking Sale Dates and Expiry Dates to prevent disputes',
          'Presenting Week 02 financial & customer-readiness metrics',
        ],
        practicalTask: 'Finalize customer policy templates and Week 02 performance summary.',
      },
    ],
  },
  {
    id: 'week-03',
    weekNumber: 'WEEK 03',
    title: 'MARKETING & BUSINESS MANAGEMENT',
    subtitle: 'Facebook advertising, brand presentation, and operating your Management Website.',
    days: [
      {
        day: 11,
        title: 'Brand Positioning & Professional Social Presence',
        summary: 'Setting up credible business pages and WhatsApp Business profiles that inspire trust.',
        topics: [
          'Structuring your Facebook Page and WhatsApp Business catalog',
          'Crafting clear bio, trust messaging, and consistent visual identity',
          'Using CapCut AI Lab and Muse AI assets for clean promotional visuals',
        ],
        practicalTask: 'Design and publish your branded business page and catalog profile.',
      },
      {
        day: 12,
        title: 'Facebook Marketing & Ad Creative Fundamentals',
        summary: 'Creating high-clarity posts and short videos that attract qualified tool buyers.',
        topics: [
          'Writing ad copy focused on real tool benefits without misleading claims',
          'Designing scroll-stopping visual creatives and short promo reels',
          'Complying with platform ad policies to keep ad accounts healthy',
        ],
        practicalTask: 'Produce 3 ad creatives using CapCut AI Lab & Muse AI bonus tools.',
      },
      {
        day: 13,
        title: 'Facebook Advertising Campaign Setup & Targeting',
        summary: 'Launching structured message/WhatsApp campaigns and controlling advertising spend.',
        topics: [
          'Campaign objective selection for WhatsApp & Messenger lead flow',
          'Audience targeting, budget pacing, and cost-per-conversation tracking',
          'Connecting advertising expenses directly to weekly profit reporting',
        ],
        practicalTask: 'Configure a live test campaign blueprint with daily budget controls.',
      },
      {
        day: 14,
        title: 'Management Website Setup & Core Operations',
        summary: 'Mastering your FREE Business Management Website for complete operational control.',
        topics: [
          'Recording Product Records, Customer Records, and daily transactions',
          'Logging Total Sales, Today’s Sales, Sale Dates, and Expiry Dates',
          'Separating Warranty Records and Non-Warranty Sales cleanly',
        ],
        practicalTask: 'Set up and log test product, customer, and warranty records on the website.',
      },
      {
        day: 15,
        title: 'Live Order Flow & Management Website Reporting',
        summary: 'Connecting incoming Facebook leads to structured order recording and P&L tracking.',
        topics: [
          'End-to-end order flow: Ad click -> WhatsApp chat -> Payment -> Delivery -> Record',
          'Reading real-time Revenue and Profit & Loss views inside the Management Website',
          'Preparing Week 03 operational & ad-spend performance report',
        ],
        practicalTask: 'Execute end-to-end simulated order logging and export weekly figures.',
      },
    ],
  },
  {
    id: 'week-04',
    weekNumber: 'WEEK 04',
    title: 'SALES & BUSINESS GROWTH',
    subtitle: 'Live practical sales closing, retention systems, weekly meetings, and Final Practical Test.',
    days: [
      {
        day: 16,
        title: 'Live Sales Execution & Lead Conversion',
        summary: 'Turning daily inquiries into confirmed paid orders through disciplined follow-up.',
        topics: [
          'Qualifying leads quickly and recommending the right tool package',
          'Structured follow-up cadence for undecided prospects',
          'Increasing average order value with complementary tool bundles',
        ],
        practicalTask: 'Conduct live inquiry handling and log real conversion outcomes.',
      },
      {
        day: 17,
        title: 'Customer Retention, Renewals & Repeat Sales',
        summary: 'Using Expiry Date alerts to turn one-time buyers into recurring monthly clients.',
        topics: [
          'Proactive renewal reminders 3–5 days before expiry dates',
          'Building referral loops and satisfied customer trust',
          'Tracking customer lifetime value inside Customer Records',
        ],
        practicalTask: 'Draft renewal reminder workflows synced with your expiry records.',
      },
      {
        day: 18,
        title: 'Scaling Operations & Weekly Performance Reviews',
        summary: 'Analyzing numbers from the 10-point Weekly Student Performance Report to guide growth.',
        topics: [
          'Evaluating ad ROI vs. net profit and adjusting winning campaigns',
          'Expanding tool offerings based on verified customer demand',
          'Structuring weekly targets and avoiding operational bottlenecks',
        ],
        practicalTask: 'Compile a full 10-point Weekly Performance Report for review.',
      },
      {
        day: 19,
        title: 'Full Business Simulation & Audit',
        summary: 'Comprehensive dress rehearsal covering sourcing, pricing, ads, fraud checks, and records.',
        topics: [
          'Auditing supplier backup, pricing sheets, and Management Website accuracy',
          'Troubleshooting difficult customer and warranty scenarios',
          'Final briefing and readiness check for Day 20 evaluation',
        ],
        practicalTask: 'Complete full pre-test operational and financial system audit.',
      },
      {
        day: 20,
        title: 'Final Practical Test & Business Readiness Evaluation',
        summary: 'Hands-on evaluation demonstrating complete mastery of every operational pillar.',
        topics: [
          'Live practical demonstration: supplier check, pricing math, and customer handling',
          'Live Management Website entry: sales, warranty records, expiry dates, and P&L',
          'Final Weekly Performance Report presentation and post-course growth roadmap',
        ],
        practicalTask: 'Complete the Final Practical Test under instructor evaluation.',
      },
    ],
  },
];

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  badge: string;
  highlight: string;
  description: string;
  deliverables: string[];
  accent: 'blue' | 'cyan' | 'gold';
}

export const FREE_BONUSES: BonusItem[] = [
  {
    id: 'capcut-ai-lab',
    number: 'BONUS 01',
    title: 'CAPCUT AI LAB',
    badge: 'FREE',
    highlight: 'CapCut Pro Included.',
    description:
      'Create crisp promotional reels, product showcase videos, and Facebook ad creatives with full pro editing tools included at no extra charge.',
    deliverables: [
      'CapCut Pro creative access included',
      'Ready for Facebook & WhatsApp video ads',
      'High-definition exports for product demos',
    ],
    accent: 'blue',
  },
  {
    id: 'muse-ai',
    number: 'BONUS 02',
    title: 'MUSE AI',
    badge: 'FREE',
    highlight: '8 Accounts FREE.',
    description:
      'Receive 8 Muse AI accounts completely free to power your creative workflows, marketing production, and live practical training exercises.',
    deliverables: [
      '8 Muse AI accounts included free',
      'Supports multi-project creative output',
      'Immediate integration with Week 03 ad labs',
    ],
    accent: 'cyan',
  },
  {
    id: 'free-management-website',
    number: 'BONUS 03',
    title: 'FREE MANAGEMENT WEBSITE',
    badge: 'FREE',
    highlight: 'Professional business management website included.',
    description:
      'Run your entire digital tool-selling operation from one dedicated website tracking sales, customers, warranties, expiry dates, and profit & loss.',
    deliverables: [
      'Normally developed for ~Rs. 2,000',
      'Included 100% FREE for enrolled students',
      'Complete sales, customer & warranty records',
    ],
    accent: 'gold',
  },
];

export interface ManagementFeature {
  id: string;
  title: string;
  description: string;
  category: 'Sales' | 'Records' | 'Finance';
}

export const MANAGEMENT_FEATURES: ManagementFeature[] = [
  {
    id: 'total-sales',
    title: 'Total Sales',
    description: 'Track cumulative order volume across all digital tools from day one.',
    category: 'Sales',
  },
  {
    id: 'todays-sales',
    title: "Today's Sales",
    description: 'Monitor real-time daily sales activity and order momentum at a glance.',
    category: 'Sales',
  },
  {
    id: 'customer-records',
    title: 'Customer Records',
    description: 'Maintain organized client profiles, contact numbers, and order histories.',
    category: 'Records',
  },
  {
    id: 'product-records',
    title: 'Product Records',
    description: 'Catalog every digital tool, wholesale cost, reseller price, and plan duration.',
    category: 'Records',
  },
  {
    id: 'warranty-records',
    title: 'Warranty Records',
    description: 'Document covered orders, replacement terms, and active support status cleanly.',
    category: 'Records',
  },
  {
    id: 'non-warranty-sales',
    title: 'Non-Warranty Sales',
    description: 'Separate non-warranty transactions clearly to eliminate post-sale disputes.',
    category: 'Sales',
  },
  {
    id: 'sale-dates',
    title: 'Sale Dates',
    description: 'Log exact purchase timestamps for accurate auditing and renewal cycles.',
    category: 'Records',
  },
  {
    id: 'expiry-dates',
    title: 'Expiry Dates',
    description: 'Stay ahead of upcoming tool expirations to drive timely customer renewals.',
    category: 'Records',
  },
  {
    id: 'revenue',
    title: 'Revenue',
    description: 'Measure gross incoming turnover across daily, weekly, and monthly periods.',
    category: 'Finance',
  },
  {
    id: 'profit-and-loss',
    title: 'Profit and Loss',
    description: 'Calculate true net profit or loss after wholesale costs and expenses.',
    category: 'Finance',
  },
];

export interface WeeklyReportMetric {
  index: number;
  title: string;
  unitHint: string;
  description: string;
}

export const WEEKLY_REPORT_ITEMS: WeeklyReportMetric[] = [
  {
    index: 1,
    title: 'Total Investment',
    unitHint: 'Capital Deployed',
    description: 'Total capital allocated toward tool stock, supplier deposits, and setup.',
  },
  {
    index: 2,
    title: 'Total Sales',
    unitHint: 'Order Count',
    description: 'Total completed tool orders fulfilled during the reporting week.',
  },
  {
    index: 3,
    title: 'Total Revenue',
    unitHint: 'Gross Turnover',
    description: 'Total customer payments collected across all product deliveries.',
  },
  {
    index: 4,
    title: 'Total Expenses',
    unitHint: 'Operating Costs',
    description: 'Combined wholesale tool costs, transaction fees, and operating expenses.',
  },
  {
    index: 5,
    title: 'Total Profit',
    unitHint: 'Net Gain',
    description: 'Verified positive net earnings retained after deducting all costs.',
  },
  {
    index: 6,
    title: 'Total Loss',
    unitHint: 'Risk / Deficit',
    description: 'Any replacements, refunds, or unrecovered shortfalls transparently logged.',
  },
  {
    index: 7,
    title: 'Number of Customers',
    unitHint: 'Active Buyers',
    description: 'Unique new and repeat customers served within the weekly cycle.',
  },
  {
    index: 8,
    title: 'Advertising Expenses',
    unitHint: 'Marketing Spend',
    description: 'Exact spend invested in Facebook marketing and promotional campaigns.',
  },
  {
    index: 9,
    title: 'Business Progress',
    unitHint: 'Operational Review',
    description: 'Assessment of supplier stability, conversion quality, and record accuracy.',
  },
  {
    index: 10,
    title: "Next Week's Business Target",
    unitHint: 'Action Plan',
    description: 'Defined sales, customer acquisition, and profit goal set for the upcoming week.',
  },
];

export interface CourseInfoCard {
  label: string;
  value: string;
  accent?: boolean;
}

export const COURSE_INFO_CARDS: CourseInfoCard[] = [
  { label: 'Course Name', value: 'Tool Selling Master Course' },
  { label: 'Duration', value: '20 Days' },
  { label: 'Training Type', value: 'Theory + Live Practical Classes' },
  { label: 'Level', value: 'Beginner to Professional' },
  { label: 'Special Free Bonuses', value: '3', accent: true },
  { label: 'Management Website', value: 'FREE', accent: true },
  { label: 'Weekly Performance Meetings', value: 'Included' },
  { label: 'Final Practical Test', value: 'Included' },
];
