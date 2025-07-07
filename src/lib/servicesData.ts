
import type { LucideIcon } from 'lucide-react';
import { FileText, Briefcase, Scale, BookOpen, Users, TrendingUp, Cpu, Handshake, Presentation, Lightbulb } from 'lucide-react';

export interface ServiceDetail {
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  description: string;
  tagline: string;
  details: ServiceDetail[];
  benefits: string[];
}

export const servicesData: Service[] = [
  {
    id: 'taxation-services',
    title: 'Taxation Services',
    subtitle: 'Direct & Indirect',
    icon: Briefcase,
    description: 'AFCO offers comprehensive Taxation Services covering both direct and indirect taxes. Our expertise includes corporate and personal tax, compliance and advisory, tax planning, financial reporting, audits, valuations, litigation support, and tax registrations or de-registrations, ensuring clients remain compliant and financially optimized.',
    tagline: "Navigating tax complexities with clarity and precision.",
    details: [
      { title: 'Corporate Tax', description: 'Comprehensive tax advisory and compliance for corporations.' },
      { title: 'Tax Operations Advisory', description: 'Optimizing tax processes and operations for greater efficiency.' },
      { title: 'Corporate Tax Compliance', description: 'Full management of corporate tax compliance and outsourcing needs.' },
      { title: 'Taxation Planning', description: 'Strategic planning to minimize tax liabilities and maximize savings.' },
      { title: 'Financial Planning', description: 'Integrating tax strategies with overall financial planning and goals.' },
      { title: 'Compliance Support', description: 'Ongoing support to ensure adherence to all tax regulations.' },
      { title: 'Litigation Support', description: 'Expert representation in tax disputes and litigation proceedings.' },
      { title: 'Tax Valuation Services', description: 'Accurate tax-related valuations for assets and businesses.' },
      { title: 'Tax Accounting Services', description: 'Specialized accounting tailored for tax reporting and compliance.' },
      { title: 'Tax Audit Services', description: 'Assistance and representation during tax audits by authorities.' },
      { title: 'Personal Taxation', description: 'Advisory, planning, and filing services for individual taxpayers.' },
      { title: 'Tax Registrations & De-Registration', description: 'Managing the complete lifecycle of tax registrations.' },
    ],
    benefits: [
        "Minimize tax liabilities through expert strategic planning.",
        "Ensure 100% compliance with all FBR regulations and deadlines.",
        "Gain a powerful advocate in any tax-related legal disputes.",
        "Free up internal resources by outsourcing complex tax functions."
    ]
  },
  {
    id: 'corporate-advisory',
    title: 'Corporate Advisory Services',
    icon: Scale,
    description: 'Our Corporate Advisory Services support the formation and management of Private/Public Companies, NGOs, Foundations, and Business Associations. We handle company liquidation, SECP compliance, legal and secretarial filings, and the registration/modification of charges, ensuring complete corporate structuring and regulatory support.',
    tagline: "Your trusted partner in corporate governance and compliance.",
    details: [
        { title: 'Company Formation & Structuring', description: 'Setting up Private/Public Companies, NGOs, Foundations (with/without shareholding), and Business Associations.' },
        { title: 'Liquidation & Winding Up', description: 'Guiding all types of companies through liquidation and winding up, including all regulatory formalities.' },
        { title: 'SECP Representation', description: 'Serving as authorized representatives before the Securities & Exchange Commission of Pakistan (SECP).' },
        { title: 'Corporate & Secretarial Support', description: 'Providing technical advice, document drafting/vetting, and serving as Company Secretary or Legal Advisor.' },
        { title: 'Statutory Filings', description: 'Preparation and submission of statutory forms and returns to the SECP as required by the Companies Ordinance.' },
        { title: 'Charge & Document Filings', description: 'Drafting and filing documents for registration/modification of charges and other legal formalities.' },
    ],
    benefits: [
        "Establish your business on a solid legal foundation.",
        "Navigate complex SECP regulations with confidence and ease.",
        "Protect your interests with meticulously drafted legal documents.",
        "Streamline corporate changes, from restructuring to dissolution."
    ]
  },
  {
    id: 'bookkeeping-accounting',
    title: 'Bookkeeping, Accountancy & Reporting',
    icon: BookOpen,
    description: 'Our Bookkeeping, Accountancy & Management Reporting services include maintaining accurate financial records on a daily, weekly, fortnightly, monthly, or annual basis, with both manual and computerized systems. All bookkeeping is aligned with Income Tax, Sales Tax, and Corporate law requirements. We also provide customized management reports to support informed decision-making and financial planning.',
    tagline: "Accurate financial insights for strategic decision-making.",
    details: [
        { title: 'Daily to Yearly Bookkeeping', description: 'Comprehensive recording of all financial transactions.' },
        { title: 'Manual & Digital Systems', description: 'Expertise in both traditional and modern accounting platforms.' },
        { title: 'Custom Reporting', description: 'Tailored financial reports for management and stakeholders.' },
        { title: 'Compliance with Law', description: 'Ensuring all bookkeeping aligns with tax and corporate regulations.' },
    ],
    benefits: [
        "Maintain pristine, audit-ready financial records at all times.",
        "Receive clear, customized reports that drive business strategy.",
        "Ensure full compliance with all financial and tax regulations.",
        "Leverage both manual and digital systems for maximum efficiency."
    ]
  },
  {
    id: 'human-resource-consultancy',
    title: 'Human Resource Consultancy',
    icon: Users,
    description: 'Our Human Resource Consultancy services are designed to enhance organizational efficiency through job analysis and design, workload assessment, and the development of effective HR policies and procedures. We offer training and development programs, conduct HR audits, and create comprehensive HR manuals. Additionally, we assist in the design and implementation of Management Information Systems (MIS) to streamline HR operations and improve workforce management.',
    tagline: "Building your most valuable asset: your people.",
    details: [
        { title: 'Job Analysis & Design', description: 'Defining roles and responsibilities to optimize team structure.' },
        { title: 'Policy Development', description: 'Crafting HR policies that align with legal standards and company culture.' },
        { title: 'HR Audits', description: 'Comprehensive reviews of HR functions for compliance and effectiveness.' },
        { title: 'MIS System Setup', description: 'Implementing Management Information Systems for HR.' },
        { title: 'Staff Training', description: 'Developing and delivering targeted training programs.' },
    ],
    benefits: [
        "Optimize your organizational structure with clear roles and responsibilities.",
        "Mitigate risk with legally sound and culturally aligned HR policies.",
        "Enhance productivity through targeted staff development programs.",
        "Improve HR efficiency with robust system implementation and audits."
    ]
  },
  {
    id: 'financial-management-consultancy',
    title: 'Financial & Management Consultancy',
    icon: TrendingUp,
    description: 'Our Financial & Management Consultancy focuses on analyzing operations, processes, and technology usage to deliver fast, integrated, and customized solutions. We help clients make informed decisions, identify and respond to emerging trends, and enhance overall performance through strategic, results-driven insights.',
    tagline: "Driving profitability and growth through financial intelligence.",
    details: [
        { title: 'Operational Analysis', description: 'Evaluating business operations to improve efficiency and profitability.' },
        { title: 'Technology Integration', description: 'Advising on and implementing financial technology solutions.' },
        { title: 'Financial Planning', description: 'Developing robust financial models and long-term plans.' },
        { title: 'Trend & Risk Forecasting', description: 'Analyzing market data to predict future trends and identify risks.' },
    ],
    benefits: [
        "Uncover hidden opportunities for efficiency and cost savings.",
        "Make proactive decisions with accurate trend and risk forecasting.",
        "Secure your company's future with robust long-term financial planning.",
        "Leverage cutting-edge technology to streamline financial operations."
    ]
  },
  {
    id: 'capacity-building',
    title: 'Capacity Building',
    icon: Handshake,
    description: 'Our Capacity Building services aim to strengthen internal capabilities through management and organizational development, team building, and business planning. We also provide specialized training in withholding tax and sales tax management, helping businesses enhance performance and ensure compliance.',
    tagline: "Empowering your team to drive organizational growth.",
    details: [
        { title: 'Internal Team Building', description: 'Programs to enhance collaboration and team effectiveness.' },
        { title: 'Business Development', description: 'Strategies and training to foster sustainable growth.' },
        { title: 'Tax Training', description: 'Specialized workshops on Withholding Tax and Sales Tax.' },
        { title: 'Organizational Growth', description: 'Holistic approaches to scaling your organization.' },
    ],
    benefits: [
        "Foster a collaborative and high-performing team culture.",
        "Equip your staff with the skills needed for sustainable business development.",
        "Improve internal tax compliance with specialized training programs.",
        "Implement a holistic strategy for scalable, long-term growth."
    ]
  },
  {
    id: 'business-strategy',
    title: 'Business Strategy Services',
    icon: Lightbulb,
    description: 'Our Business Strategy Services include conducting feasibility studies, performing financial analysis, and offering expert investment counseling and project financing guidance, helping clients make strategic, data-driven business decisions.',
    tagline: "Transforming vision into viable, successful ventures.",
    details: [
        { title: 'Feasibility Studies', description: 'In-depth analysis to assess the viability of new projects or ventures.' },
        { title: 'Investment Counseling', description: 'Expert advice for making sound investment decisions.' },
        { title: 'Project Financing', description: 'Assistance in securing funding for major projects.' },
        { title: 'Strategic Planning', description: 'Facilitating long-term business planning and goal setting.' },
    ],
    benefits: [
        "Validate your business ideas with comprehensive feasibility studies.",
        "Make informed, confident investment decisions with expert counsel.",
        "Secure the necessary capital to bring your major projects to life.",
        "Develop a clear, actionable roadmap for long-term success."
    ]
  },
  {
    id: 'other-consultancies',
    title: 'Other Consultancies',
    icon: Cpu,
    description: 'Our Other Consultancies cover the drafting of various deeds and agreements, providing legal advisory services on a monthly or case-by-case basis, and offering accounting and inventory software analysis and training to support operational efficiency and compliance.',
    tagline: "Specialized support for your unique business needs.",
    details: [
        { title: 'Deed & Contract Drafting', description: 'Professional drafting and review of legal documents.' },
        { title: 'Monthly & On-Call Legal Advisory', description: 'Retainer-based legal support for ongoing needs.' },
        { title: 'Software Review & Training', description: 'Guidance on inventory and accounting software.' },
    ],
    benefits: [
        "Protect your interests with professionally drafted legal agreements.",
        "Access expert legal advice exactly when you need it.",
        "Optimize your operations with the right software and training."
    ]
  },
  {
    id: 'trainings-courses',
    title: 'Trainings & Taxation Courses',
    icon: Presentation,
    description: "Our Trainings and Taxation Courses include in-house and outsourced programs on tax management, e-filing, and corporate services. We've partnered with SMEDA, various Chambers of Commerce, and organizations like USAID and CNFA to deliver training across major cities and online. Notably, we’ve conducted a nationwide Training of Trainers (ToT) on Income Tax and Sales Tax E-Filing and Compliance, empowering professionals and businesses throughout Pakistan.",
    tagline: "Sharing knowledge to elevate industry standards.",
    details: [
        { title: 'National-Level Workshops', description: 'Leading seminars and workshops across Pakistan.' },
        { title: 'SMEDA & NBDP Collaborations', description: 'Partnering with government bodies to deliver training.' },
        { title: 'Training of Trainers (ToT)', description: 'Developing the skills of professional trainers.' },
        { title: 'USAID/CNFA Programs', description: 'Delivering specialized online programs with international partners.' },
    ],
    benefits: [
        "Access industry-leading knowledge from nationally recognized experts.",
        "Gain practical skills through programs developed with leading institutions.",
        "Benefit from our experience in training trainers and delivering large-scale workshops."
    ]
  },
];

    
