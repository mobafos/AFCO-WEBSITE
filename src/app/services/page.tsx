'use client';

import { Button } from '@/components/ui/button';
import { FileText, Briefcase, Scale, BookOpen, Users, TrendingUp, Cpu, Handshake, Presentation, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import ServicesSidebar from '@/components/ServicesSidebar';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';

const servicesData = [
  {
    id: 'taxation-services',
    title: 'Taxation Services',
    subtitle: 'Direct & Indirect',
    icon: Briefcase,
    description: 'End-to-end solutions in direct and indirect taxation, from strategic planning and compliance to representation in litigation.',
    details: [
      { title: 'Corporate Tax', description: 'Comprehensive handling of corporate tax obligations.' },
      { title: 'Tax Planning', description: 'Strategic planning to optimize tax efficiency.' },
      { title: 'Compliance', description: 'Ensuring adherence to all tax regulations and deadlines.' },
      { title: 'Litigation', description: 'Expert representation in tax-related legal disputes.' },
      { title: 'Personal Tax', description: 'Advisory and filing services for individuals.' },
      { title: 'Tax Registration/De-Registration', description: 'Managing all aspects of tax registration processes.' },
    ],
  },
  {
    id: 'corporate-advisory',
    title: 'Corporate Advisory Services',
    icon: Scale,
    description: 'Expert guidance on company formation, SECP compliance, legal drafting, and corporate restructuring for all business types.',
    details: [
        { title: 'Company Incorporation', description: 'Handling formation for Private, Public, NGO, and Foundations.' },
        { title: 'SECP Compliance', description: 'Managing all regulatory filings and compliance with the SECP.' },
        { title: 'Legal Advisory', description: 'Providing expert legal opinions and guidance.' },
        { title: 'Secretarial Filings', description: 'Overseeing all necessary secretarial and corporate records.' },
        { title: 'Liquidation & Winding Up', description: 'Guiding companies through dissolution processes.' },
    ],
  },
  {
    id: 'bookkeeping-accounting',
    title: 'Bookkeeping, Accountancy & Reporting',
    icon: BookOpen,
    description: 'Meticulous bookkeeping, financial reporting, and system management to support informed, strategic business decisions.',
    details: [
        { title: 'Daily to Yearly Bookkeeping', description: 'Comprehensive recording of all financial transactions.' },
        { title: 'Manual & Digital Systems', description: 'Expertise in both traditional and modern accounting platforms.' },
        { title: 'Custom Reporting', description: 'Tailored financial reports for management and stakeholders.' },
        { title: 'Compliance with Law', description: 'Ensuring all bookkeeping aligns with tax and corporate regulations.' },
    ],
  },
  {
    id: 'human-resource-consultancy',
    title: 'Human Resource Consultancy',
    icon: Users,
    description: 'Strategic HR services including audits, policy design, system implementation, and staff development to boost workforce efficiency.',
    details: [
        { title: 'Job Analysis & Design', description: 'Defining roles and responsibilities to optimize team structure.' },
        { title: 'Policy Development', description: 'Crafting HR policies that align with legal standards and company culture.' },
        { title: 'HR Audits', description: 'Comprehensive reviews of HR functions for compliance and effectiveness.' },
        { title: 'MIS System Setup', description: 'Implementing Management Information Systems for HR.' },
        { title: 'Staff Training', description: 'Developing and delivering targeted training programs.' },
    ],
  },
  {
    id: 'financial-management-consultancy',
    title: 'Financial & Management Consultancy',
    icon: TrendingUp,
    description: 'In-depth operational analysis, technology integration, and financial planning to identify opportunities and mitigate risks.',
    details: [
        { title: 'Operational Analysis', description: 'Evaluating business operations to improve efficiency and profitability.' },
        { title: 'Technology Integration', description: 'Advising on and implementing financial technology solutions.' },
        { title: 'Financial Planning', description: 'Developing robust financial models and long-term plans.' },
        { title: 'Trend & Risk Forecasting', description: 'Analyzing market data to predict future trends and identify risks.' },
    ],
  },
  {
    id: 'capacity-building',
    title: 'Capacity Building',
    icon: Handshake,
    description: 'Strengthening your organization from within through targeted team building, business development, and specialized tax training.',
    details: [
        { title: 'Internal Team Building', description: 'Programs to enhance collaboration and team effectiveness.' },
        { title: 'Business Development', description: 'Strategies and training to foster sustainable growth.' },
        { title: 'Tax Training', description: 'Specialized workshops on Withholding Tax and Sales Tax.' },
        { title: 'Organizational Growth', description: 'Holistic approaches to scaling your organization.' },
    ],
  },
  {
    id: 'business-strategy',
    title: 'Business Strategy Services',
    icon: Lightbulb,
    description: 'High-level strategic support including feasibility studies, investment counseling, and project financing to guide your vision.',
    details: [
        { title: 'Feasibility Studies', description: 'In-depth analysis to assess the viability of new projects or ventures.' },
        { title: 'Investment Counseling', description: 'Expert advice for making sound investment decisions.' },
        { title: 'Project Financing', description: 'Assistance in securing funding for major projects.' },
        { title: 'Strategic Planning', description: 'Facilitating long-term business planning and goal setting.' },
    ],
  },
  {
    id: 'other-consultancies',
    title: 'Other Consultancies',
    icon: Cpu,
    description: 'A range of specialized advisory services, including legal drafting, on-call advisory, and accounting software implementation.',
    details: [
        { title: 'Deed & Contract Drafting', description: 'Professional drafting and review of legal documents.' },
        { title: 'Monthly & On-Call Legal Advisory', description: 'Retainer-based legal support for ongoing needs.' },
        { title: 'Software Review & Training', description: 'Guidance on inventory and accounting software.' },
    ],
  },
  {
    id: 'trainings-courses',
    title: 'Trainings & Taxation Courses',
    icon: Presentation,
    description: 'Nationally recognized training workshops and courses developed in collaboration with leading institutions like SMEDA and USAID.',
    details: [
        { title: 'National-Level Workshops', description: 'Leading seminars and workshops across Pakistan.' },
        { title: 'SMEDA & NBDP Collaborations', description: 'Partnering with government bodies to deliver training.' },
        { title: 'Training of Trainers (ToT)', description: 'Developing the skills of professional trainers.' },
        { title: 'USAID/CNFA Programs', description: 'Delivering specialized online programs with international partners.' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-dark-navy text-white">
      <Navbar />
      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="relative py-32 md:py-48 text-center overflow-hidden bg-grid-white/[0.05]">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto opacity-0 animate-fade-in-up">
              <h1 className="text-5xl md:text-7xl font-headline font-bold">
                <span className="text-primary">Our</span> <span className="text-white">Services</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto" style={{ animationDelay: '0.2s' }}>
                Explore our complete range of taxation, legal, advisory, and consultancy services — trusted by 5000+ clients nationwide.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4" style={{ animationDelay: '0.4s' }}>
                <Button asChild size="lg" className="btn-pulse-rounded group sh02 bg-primary text-primary-foreground hover:bg-dark-navy hover:text-primary font-bold text-lg py-4 px-8 rounded-md shadow-lg w-full sm:w-auto transition-colors">
                  <Link href="#services-list">
                    View Full Service List
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg py-4 px-8 w-full sm:w-auto glow-on-hover">
                   <a href="https://drive.google.com/file/d/1MxNULh1eYAjfcDkbDQPJVuk5eOX_Z1bz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                     <FileText className="mr-2 h-5 w-5" />
                     View Company Profile
                   </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Section */}
        <div id="services-list" className="container mx-auto px-4 py-20 sm:py-28">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
            {/* Sticky Sidebar */}
            <aside className="lg:w-1/4 lg:sticky lg:top-24 self-start">
              <ServicesSidebar services={servicesData} />
            </aside>

            {/* Services Grid */}
            <div className="lg:w-3/4 flex-grow">
              <div className="space-y-16">
                {servicesData.map((service, index) => (
                  <ServiceCard 
                    key={service.id} 
                    id={service.id}
                    icon={service.icon} 
                    title={service.title} 
                    subtitle={service.subtitle}
                    description={service.description} 
                    details={service.details}
                    animationDelay={index * 100}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Section */}
        <section className="bg-gradient-to-r from-primary/10 to-accent/10 py-20">
            <div className="container mx-auto px-4 text-center">
                 <h2 className="text-3xl md:text-4xl font-headline font-bold text-white mb-4">
                    Not sure which service suits you?
                 </h2>
                 <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                    Let our experts guide you. We provide personalized consultations to understand your unique needs and recommend the most effective solutions for your business.
                 </p>
                 <Button asChild size="lg" className="sh02 bg-primary text-primary-foreground hover:bg-accent font-bold text-lg py-4 px-8 rounded-md shadow-lg transition-colors">
                    <Link href="/#contact">Talk to an Expert</Link>
                 </Button>
            </div>
        </section>

      </main>
      <Footer />
      <FloatingSocialMenu />
      <ScrollToTopButton />
    </div>
  );
}
