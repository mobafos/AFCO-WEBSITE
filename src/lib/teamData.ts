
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
    description: "Mr. Muhammad Farid Khan (Late), Founding Partner and Principal of AFCO, established the firm’s strong professional foundation with visionary leadership. His expertise in taxation, finance, and corporate consultancy shaped AFCO into a trusted name in the industry. With a legacy built on integrity, excellence, and client commitment, Mr. Farid’s contributions continue to inspire the firm’s values and long-standing reputation for quality and reliability in professional services.",
    photoUrl: 'https://i.ibb.co/4ZkHG2sB/1.jpg',
    category: 'leadership',
  },
  {
    name: 'Asif Fareed',
    title: 'MANAGING PARTNER / DIRECTOR',
    description: 'Adv High Court and SECP-registered intermediary. He is an expert in tax planning, tax returns, compliance with tax notices, and litigation before IRO, CIR, CIR (Appeals), ATIR, and High Court. A certified corporate trainer in Income Tax, Sales Tax, and Withholding Tax, he holds CMA (Finalist), CA (Articles), MBA (Finance), and LLB degrees. He is also the Chairman of the Tax Bar Committee at IHCBA and former Secretary of RITBA.',
    photoUrl: 'https://i.ibb.co/vxwYq9Nt/4.jpg',
    category: 'leadership',
  },
  {
    name: 'Atif Fareed',
    title: 'PARTNER / DIRECTOR',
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
  {
    name: 'Sheraz Akram',
    title: 'Manager Tax and Corporate',
    description: 'ITP. BBA Finance ICMA. Specializes in financial reporting bookkeeping and tax litigation.',
    photoUrl: 'https://i.ibb.co/Q7rqrt5h/8.jpg',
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
    name: 'Muhammad Imtiaz Khan',
    title: 'Accounts & Finance Executive',
    description: 'MBA Finance. Manages financial operations accounting systems and internal reporting.',
    photoUrl: 'https://i.ibb.co/fwmDm0B/7.jpg',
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
    name: 'Riyan Ali Ch.',
    title: 'Intern Corporate Tax',
    description: 'Supports documentation client submissions and coordination.',
    photoUrl: 'https://i.ibb.co/t6ngMV9/2.jpg',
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
    name: 'Ahmed Hassan Haider',
    title: 'Intern Tax and Corporate',
    description: 'Supports documentation SECP submissions and compliance processes.',
    photoUrl: 'https://i.ibb.co/xKGp6V9y/1.jpg',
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
