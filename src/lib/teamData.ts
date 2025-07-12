
export interface TeamMember {
  name: string;
  title: string;
  description: string;
  photoUrl: string;
  category: 'leadership' | 'core';
}

export const teamData: TeamMember[] = [
  // Leadership
  {
    name: 'M. Farid Khan (Late)',
    title: 'Founder & Principal Partner',
    description: "Mr. Muhammad Farid Khan (Late), Founding Partner and Principal of AFCO, established the firm’s strong professional foundation with visionary leadership. His expertise in taxation, finance, and corporate consultancy shaped AFCO into a trusted name in the industry. With a legacy built on integrity, excellence, and client commitment, Mr. Farid’s contributions continue to inspire the firm’s values and long-standing reputation for quality and reliability in professional services.",
    photoUrl: 'https://i.ibb.co/4ZkHG2sB/1.jpg',
    category: 'leadership',
  },
  {
    name: 'Asif Fareed',
    title: 'Senior Managing Partner',
    description: 'Adv High Court and SECP-registered intermediary. He is an expert in tax planning, tax returns, compliance with tax notices, and litigation before IRO, CIR, CIR (Appeals), ATIR, and High Court. A certified corporate trainer in Income Tax, Sales Tax, and Withholding Tax, he holds CMA (Finalist), CA (Articles), MBA (Finance), and LLB degrees. He is also the Chairman of the Tax Bar Committee at IHCBA and former Secretary of RITBA.',
    photoUrl: 'https://i.ibb.co/vxwYq9Nt/4.jpg',
    category: 'leadership',
  },
  {
    name: 'Atif Fareed',
    title: 'Partner',
    description: "Atif Fareed, Partner at Asif Farid and Company LLP, brings extensive expertise in taxation, corporate affairs, and financial consultancy. With a strategic mindset and a client-focused approach, he plays a key role in guiding businesses through complex regulatory landscapes. His dedication to professional excellence and ethical standards has made him a trusted advisor for clients seeking reliable solutions in a dynamic business environment.",
    photoUrl: 'https://i.postimg.cc/VsJmzSRz/2.jpg',
    category: 'leadership',
  },
  {
    name: 'Shazia Mushtaq',
    title: 'Partner',
    description: "Mrs. Shazia Mushtaq, Partner at Asif Farid and Company LLP (AFCO), brings a strong background in education and consultancy. Holding degrees in B.A., B.Ed., and M.A. (Education), she plays a key role in driving organizational development and providing strategic support. Her expertise in training, communication, and educational planning enhances the firm’s capacity to deliver client-focused solutions with clarity, structure, and long-term impact.",
    photoUrl: 'https://i.ibb.co/Fbbt4x0w/3.jpg',
    category: 'leadership',
  },
  // Core Team
  {
    name: 'Mohsin Ali Syed',
    title: 'Manager Tax & Admin',
    description: 'BBA (Finance), MBA (Supply Chain). Handles tax, logistics, and corporate administration.',
    photoUrl: 'https://i.ibb.co/wFHcpVFj/10.jpg',
    category: 'core',
  },
  {
    name: 'Sheraz Akram',
    title: 'Tax & Accounts Specialist',
    description: 'ITP with BBA and ICMA. Expert in bookkeeping, reporting, and litigation.',
    photoUrl: 'https://i.ibb.co/Q7rqrt5h/8.jpg',
    category: 'core',
  },
  {
    name: 'Hafiz Irfan Shabber Kayani',
    title: 'Legal Associate',
    description: 'Advocate High Court. Specializes in tax, civil, and criminal law.',
    photoUrl: 'https://i.ibb.co/Pv86QCcK/5.jpg',
    category: 'core',
  },
  {
    name: 'Rizwan Shabber Kayani',
    title: 'Legal & Regulatory Advisor',
    description: 'Advocate High Court with LLB and LLM. Focuses on corporate and company law.',
    photoUrl: 'https://i.ibb.co/SHvhnsd/9.jpg',
    category: 'core',
  },
  {
    name: 'Ch. Saad Bin Shafique',
    title: 'Legal Associate',
    description: 'Advocate High Court. Handles civil and criminal matters.',
    photoUrl: 'https://i.ibb.co/jvDV32n6/4.jpg',
    category: 'core',
  },
  {
    name: 'Aazam Khan',
    title: 'Associate',
    description: 'LLB. Supports corporate and civil legal documentation.',
    photoUrl: 'https://i.ibb.co/1YR1Mz8s/2.jpg',
    category: 'core',
  },
  {
    name: 'Hamdoon Ibrahim Joiya',
    title: 'Legal Associate',
    description: 'Advocate High Court. Focuses on tax and corporate law.',
    photoUrl: 'https://i.ibb.co/XrMtYQQB/3.jpg',
    category: 'core',
  },
  {
    name: 'Zulqarnain Abbasi',
    title: 'Tax & Corporate Division Associate',
    description: 'LLB in Shariah & Law. Works in legal advisory and compliance.',
    photoUrl: 'https://i.ibb.co/S4S1gTyk/1.jpg',
    category: 'core',
  },
  {
    name: 'Ms. Sadeem Abbasi',
    title: 'Communication Executive',
    description: 'ICA in Statistics & Computer. Manages correspondence and client coordination.',
    photoUrl: 'https://i.ibb.co/tw09W93k/11.jpg',
    category: 'core',
  },
  {
    name: 'Muhammad Imtiaz Khan',
    title: 'Accounts Manager',
    description: 'MBA Finance. Manages account reporting and compliance.',
    photoUrl: 'https://i.ibb.co/fwmDm0B/7.jpg',
    category: 'core',
  },
  {
    name: 'Mujahid Abbas Gondal',
    title: 'Tax and Corporate Intern',
    description: 'LLB in Shariah & Law. Supports legal filings and documentation.',
    photoUrl: 'https://i.ibb.co/bj4HLYh8/6.jpg',
    category: 'core',
  },
  {
    name: 'Ahmed Hassan Haider',
    title: 'Intern Tax & Corporate',
    description: 'Supports the tax and corporate teams with research and documentation.',
    photoUrl: 'https://i.ibb.co/xKGp6V9y/1.jpg',
    category: 'core',
  },
  {
    name: 'Riyan Ali CH.',
    title: 'Intern Corporate & Tax',
    description: 'Assists with corporate filings and tax compliance tasks.',
    photoUrl: 'https://i.ibb.co/t6ngMV9/2.jpg',
    category: 'core',
  },
  {
    name: 'Abid Hussain',
    title: 'Office Assistant',
    description: 'Provides essential administrative and operational support to the firm.',
    photoUrl: 'https://i.ibb.co/LhS5GfRr/3.jpg',
    category: 'core',
  },
  {
    name: 'Arshad Ali',
    title: 'Trainee ITP',
    description: 'Trainee Income Tax Practitioner learning the intricacies of tax law.',
    photoUrl: 'https://i.ibb.co/6RMrS5TR/4.jpg',
    category: 'core',
  },
  {
    name: 'Back Office Team',
    title: 'Operations Staff',
    description: 'Our dedicated back office staff supports daily operations, compliance, documentation, and client service — ensuring everything runs smoothly at AFCO.',
    photoUrl: 'https://i.ibb.co/0yTzSgpL/12.jpg',
    category: 'core',
  },
];
