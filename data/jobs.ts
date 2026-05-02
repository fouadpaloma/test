import { Job } from '../types/job';

export const jobs: Job[] = [
  {
    slug: 'product-design-lead',
    title: 'Product Design Lead',
    department: 'Design',
    location: 'Remote / Global',
    type: 'Full-time',
    description:
      'Design elegant payments experiences across wallets, commerce and enterprise flows. Own product quality from concept to launch within a global fintech ecosystem.',
    responsibilities: [
      'Lead design systems and interface experiences for consumer and enterprise products.',
      'Translate complex payment journeys into simplified, polished interactions.',
      'Collaborate closely with product, engineering, and compliance to deliver trust-centered design.',
      'Mentor other designers and shape our product design culture.',
    ],
    requirements: [
      '7+ years of product design experience, ideally in fintech or payments.',
      'Proven experience launching cross-border or crypto-enabled products.',
      'Strong visual, interaction, and systems thinking skills.',
      'Comfort working in a fast-moving team with high design standards.',
    ],
  },
  {
    slug: 'backend-engineer-payments',
    title: 'Backend Engineer, Payments',
    department: 'Engineering',
    location: 'New York, NY',
    type: 'Full-time',
    description:
      'Build robust infrastructure for payment authorization, settlement, and crypto custody. Focus on reliability, security, and seamless cross-border scaling.',
    responsibilities: [
      'Develop APIs and event-driven services for payments and wallet infrastructure.',
      'Optimize transaction flows for low latency and high resiliency.',
      'Partner with security and compliance to maintain industry-grade controls.',
      'Drive code quality through peer review, testing, and observability.',
    ],
    requirements: [
      '5+ years of backend engineering experience with distributed systems.',
      'Experience in payments, banking, or crypto infrastructure is strongly preferred.',
      'Fluent in TypeScript, Go, Python, or similar server-side languages.',
      'Deep understanding of API design, databases, and service orchestration.',
    ],
  },
  {
    slug: 'growth-marketing-manager',
    title: 'Growth Marketing Manager',
    department: 'Marketing',
    location: 'London, UK',
    type: 'Full-time',
    description:
      'Develop sophisticated acquisition and retention strategies for UPay’s global products. Lead campaigns that reflect our premium position in digital payments.',
    responsibilities: [
      'Own performance channels and lifecycle campaigns for digital wallet activation.',
      'Build measurement frameworks for acquisition efficiency and healthy growth.',
      'Collaborate with product, design, and analytics to surface meaningful insights.',
      'Refine messaging for enterprise and consumer audiences across regions.',
    ],
    requirements: [
      '4+ years of growth or performance marketing experience, preferably in fintech.',
      'Strong analytical skills and experience with campaign measurement tools.',
      'Excellent writing, planning, and stakeholder communication skills.',
      'A bias for decision-making grounded in customer behavior and business outcomes.',
    ],
  },
  {
    slug: 'enterprise-partnerships',
    title: 'Enterprise Partnerships Lead',
    department: 'Sales',
    location: 'Singapore',
    type: 'Full-time',
    description:
      'Build strategic partnerships with banks, enterprise platforms, and fintech services to expand UPay’s global payments network.',
    responsibilities: [
      'Identify and nurture high-value partnerships across payments and crypto ecosystems.',
      'Own commercial negotiations, go-to-market strategy, and joint product delivery.',
      'Align internal teams around partner success and operational execution.',
      'Monitor market signals and shape offers that generate long-term revenue.',
    ],
    requirements: [
      '5+ years of B2B partnerships or business development experience.',
      'Experience in payments, fintech, or financial infrastructure partnerships.',
      'Excellent stakeholder management and deal execution skills.',
      'Comfort operating at the intersection of product, operations, and sales.',
    ],
  },
];

