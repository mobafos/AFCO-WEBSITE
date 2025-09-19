
export interface TeamMember {
  name: string;
  title: string;
  description: string;
  photoUrl: string;
  category: 'leadership' | 'manager' | 'core';
}

export const teamData: TeamMember[] = [
  // Leadership
  {
    name: 'M. Farid Khan (Late)',
    title: 'Founder & Principal Partner',
    description: "Founder of AFCO, Mr. Farid laid the professional foundation of the firm. His guidance in taxation, finance, and corporate consultancy shaped AFCO’s strong and trusted presence in the industry.",
    photoUrl: 'https://i.postimg.cc/q7SPHXSq/1.jpg',
    category: 'leadership',
  },
  {
    name: 'Asif Fareed',
    title: 'Managing Partner / Director',
    description: 'Asif Fareed is an Adv High Court, Ex -Secretary RITBA, and registered ITP with qualifications in CMA (Finalist), CA (Articles), MBA (Finance), and LLB. He specializes in tax planning, returns, compliance, and litigation before IRO, CIR, ATIR, and High Court. He also serves as a master corporate trainer in income, sales, and withholding taxes, and is a SECP-registered intermediary.',
    photoUrl: 'https://i.postimg.cc/KjyCRcZy/2.jpg',
    category: 'leadership',
  },
  {
    name: 'Atif Fareed',
    title: 'Partner / Director',
    description: 'Atif Fareed is a qualified ITP and ACCA (UK) member, holding an MBF and having completed CA Articles. He specializes in the management of accounts, budgeting, and financial analysis, providing clients with practical insights for informed decision-making.',
    photoUrl: 'https://i.postimg.cc/Hn4R5Gx8/3.jpg',
    category: 'leadership',
  },
  {
    name: 'Shazia Mushtaq',
    title: 'Partner',
    description: 'Mrs. Shazia Mushtaq is a Partner at AFCO with a background in education and consultancy. She holds a B.A., B.Ed., and M.A. (Education), contributing to organizational growth and strategic support.',
    photoUrl: 'https://i.postimg.cc/9M9vmwHp/4.jpg',
    category: 'leadership',
  },
  // Managers
  {
    name: 'Mohsin Ali Syed',
    title: 'Manager Tax and Admin',
    description: 'ITP. BBA Finance MBA Supply Chain. Manages tax compliance, administration, and operational support.',
    photoUrl: 'https://i.ibb.co/wFHcpVFj/10.jpg',
    category: 'manager',
  },
  {
    name: 'Hafiz Irfan Shabber Kayani',
    title: 'Manager Legal and Corporate',
    description: 'Advocate High Court. BSc LLB. Focused on corporate tax civil and criminal law.',
    photoUrl: 'https://i.ibb.co/Pv86QCcK/5.jpg',
    category: 'manager',
  },
  // Core Team
  {
    name: 'Rizwan Shabber Kayani',
    title: 'Legal & Regulatory Advisor',
    description: 'Advocate High Court. LLB LLM. Handles civil corporate and company litigation.',
    photoUrl: 'https://i.ibb.co/SHvhnsd/9.jpg',
    category: 'core',
  },
  {
    name: 'Ch. Saad Bin Shafique',
    title: 'Legal Associate',
    description: 'Advocate High Court. BCom LLB. Works on civil and criminal litigation and legal drafting.',
    photoUrl: 'https://i.ibb.co/jvDV32n6/4.jpg',
    category: 'core',
  },
  {
    name: 'Aazam Khan',
    title: 'Associate Tax/Legal',
    description: 'LLB. Specializes in legal drafting SECP filings and corporate documentation.',
    photoUrl: 'https://i.ibb.co/1YR1Mz8s/2.jpg',
    category: 'core',
  },
  {
    name: 'Hamdoon Ibrahim Joiya',
    title: 'Legal Associate',
    description: 'Advocate High Court. BSc LLB. Provides corporate legal advisory and tax consultancy.',
    photoUrl: 'https://i.ibb.co/XrMtYQQB/3.jpg',
    category: 'core',
  },
  {
    name: 'Zulqarnain Abbasi',
    title: 'Tax & Corporate Division Associate',
    description: 'LLB Shariah and Law. Supports tax compliance corporate law and legal research.',
    photoUrl: 'https://i.ibb.co/S4S1gTyk/1.jpg',
    category: 'core',
  },
  {
    name: 'Mujahid Abbas Gondal',
    title: 'Intern Tax and Corporate',
    description: 'LLB Shariah and Law. Assists in documentation legal filings and compliance.',
    photoUrl: 'https://i.ibb.co/bj4HLYh8/6.jpg',
    category: 'core',
  },
  {
    name: 'Ms. Sadeem Abbasi',
    title: 'Communication Executive',
    description: 'ICA Statistics and Computer. Manages client coordination correspondence and office support.',
    photoUrl: 'https://i.ibb.co/tw09W93k/11.jpg',
    category: 'core',
  },
  {
    name: 'Ahmed Hassan Haider',
    title: 'Intern Tax and Corporate',
    description: 'Supports documentation SECP submissions and compliance processes.',
    photoUrl: 'https://i.ibb.co/xKGp6V9y/1.jpg',
    category: 'core',
  },
  {
    name: 'Aiman Mukhtar',
    title: 'Trainee Income Tax',
    description: 'Assists with tax filing client communication and compliance support.',
    photoUrl: 'https://i.postimg.cc/GhYQwQTG/New-staff.jpg',
    category: 'core',
  },
  {
    name: 'Arshad Ali',
    title: 'Trainee Tax and Legal',
    description: 'Assists with tax procedures case preparation and legal support.',
    photoUrl: 'https://i.ibb.co/6RMrS5TR/4.jpg',
    category: 'core',
  },
  {
    name: 'Abid Hussain',
    title: 'Office Assistant',
    description: 'Manages administrative tasks office operations and daily support functions.',
    photoUrl: 'https://i.ibb.co/LhS5GfRr/3.jpg',
    category: 'core',
  },
];
