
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
    description: "As the visionary Founding Father of Asif Farid & Company LLP (AFCO), the late Mr. Muhammad Farid Khan laid the cornerstone of the firm with unmatched dedication, integrity, and foresight. With deep expertise spanning accounting, financial services, corporate litigation, compliance, and business consultancy, he provided not only technical leadership but also moral and ethical direction. His unwavering commitment to excellence and his hands-on mentorship cultivated a highly professional and principled culture within the firm — one rooted in discipline, client-first values, and legal precision. The professional environment he created continues to shape AFCO's reputation as one of the most trusted advisory firms in Pakistan, and his legacy remains an enduring pillar of the company’s success.",
    photoUrl: 'https://i.postimg.cc/1XsYgGzD/1.png',
    category: 'leadership',
  },
  {
    name: 'Asif Fareed',
    title: 'Managing Partner / Director',
    description: 'Asif Fareed serves as the Managing Partner at AFCO, bringing over 20 years of multidisciplinary expertise in taxation, corporate law, and financial consultancy. A qualified Adv High Court and a SECP-registered intermediary, he is widely recognized for his proficiency in tax planning, filing of tax returns, and handling complex compliance matters. He regularly represents clients before taxation authorities including IRO, CIR, CIR (Appeals), ATIR, and even at the High Court level. As a certified corporate trainer, he has conducted numerous workshops and seminars across Pakistan on Income Tax, Sales Tax, and Withholding Tax. His academic background includes CMA (Finalist), MBA in Finance, LLB, and completion of CA Articles, equipping him with the analytical and legal insight necessary for high-level strategic advisory. He has also held prominent positions such as Secretary-General of the Rawalpindi Islamabad Tax Bar Association (RITBA) and is the current Chairman of the Tax Bar Committee at the Islamabad High Court Bar Association (IHCBA) — underscoring his active leadership in Pakistan’s legal and tax community.',
    photoUrl: 'https://i.postimg.cc/tJkvFs1w/2.png',
    category: 'leadership',
  },
  {
    name: 'Atif Fareed',
    title: 'Partner / Director',
    description: 'Atif Fareed, a Partner at Asif Farid & Company LLP (AFCO), is a qualified Income Tax Practitioner with a strong academic background that includes ACCA (UK), Masters in Banking & Finance (MBF), and completion of Chartered Accountancy (CA) Articles. With a focus on strategic financial management, he specializes in the oversight of accounting systems, budgeting, and in-depth financial analysis to support data-driven decision-making for businesses of all sizes. His expertise extends to navigating complex taxation frameworks and offering actionable insights that improve operational efficiency and compliance. Known for his client-centered approach and professional integrity, Atif plays a pivotal role in providing tailored financial and corporate advisory solutions, helping clients succeed in today’s fast-changing regulatory and economic environment.',
    photoUrl: 'https://i.postimg.cc/CMsQ3Qv7/3.png',
    category: 'leadership',
  },
  {
    name: 'Shazia Mushtaq',
    title: 'Partner',
    description: 'Mrs. Shazia Mushtaq, Partner at Asif Farid & Company LLP (AFCO), brings a strong background in education and consultancy. She holds academic degrees in B.A., B.Ed., and M.A. (Education), and plays a key role in driving organizational development and providing strategic support. Her expertise in training, communication, and educational planning enhances the firm’s capacity to deliver client-focused solutions with clarity, structure, and long-term impact.',
    photoUrl: 'https://i.postimg.cc/TY24fJF6/4.png',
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
