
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
  // Core Team
  {
    name: 'Rizwan Shabber Kayani',
    title: 'Legal & Regulatory Advisor',
    description: 'Adv High Court (LLB, LLM) handles corporate, civil, and company litigation matters.',
    photoUrl: 'https://i.ibb.co/SHvhnsd/9.jpg',
    category: 'core',
  },
  {
    name: 'Mohsin Ali Syed',
    title: 'MANAGER TAX & ADMIN',
    description: 'ITP, BBA (Finance), MBA (Supply Chain), Expert in tax, corporate processes, and administrative operations.',
    photoUrl: 'https://i.ibb.co/wFHcpVFj/10.jpg',
    category: 'core',
  },
  {
    name: 'Hafiz Irfan Shabber Kayani',
    title: 'MANAGER LEGAL / CORPORATE',
    description: 'Advocate High Court, BSc, LLB, Focuses on civil, criminal, and corporate tax matters.',
    photoUrl: 'https://i.ibb.co/Pv86QCcK/5.jpg',
    category: 'core',
  },
  {
    name: 'Ch. Saad Bin Shafique',
    title: 'Legal Associate',
    description: 'Advocate High Court, B.Com, LLB, Associate in civil and criminal litigation.',
    photoUrl: 'https://i.ibb.co/jvDV32n6/4.jpg',
    category: 'core',
  },
  {
    name: 'Sheraz Akram',
    title: 'MANAGER TAX & CORPORATE',
    description: 'ITP, BBA (Finance), ICMA, Specializes in accounting, financial reporting, and tax litigation.',
    photoUrl: 'https://i.ibb.co/Q7rqrt5h/8.jpg',
    category: 'core',
  },
  {
    name: 'Muhammad Imtiaz Khan',
    title: 'ACCOUNTS & FINANCE EXECUTIVE',
    description: 'MBA (Finance), Manages accounts, financial records, and reporting systems.',
    photoUrl: 'https://i.ibb.co/fwmDm0B/7.jpg',
    category: 'core',
  },
  {
    name: 'Aazam Khan',
    title: 'ASSOCIATE TAX / LEGAL',
    description: 'LLB, associate with focus on corporate law, documentation, and legal drafting.',
    photoUrl: 'https://i.ibb.co/1YR1Mz8s/2.jpg',
    category: 'core',
  },
  {
    name: 'Hamdoon Ibrahim Joiya',
    title: 'Legal Associate',
    description: 'Advocate High Court, B.Sc., LLB, Specializes in tax advisory and corporate legal matters.',
    photoUrl: 'https://i.ibb.co/XrMtYQQB/3.jpg',
    category: 'core',
  },
  {
    name: 'Zulqarnain Abbasi',
    title: 'Tax & Corporate Division Associate',
    description: 'LLB (Shariah & Law), Supports tax and corporate legal processes and compliance.',
    photoUrl: 'https://i.ibb.co/S4S1gTyk/1.jpg',
    category: 'core',
  },
  {
    name: 'Mujahid Abbas Gondal',
    title: 'TRAINEE TAX & LEGAL',
    description: 'LLB (Shariah & Law), Intern assisting with corporate documentation and tax filings.',
    photoUrl: 'https://i.ibb.co/bj4HLYh8/6.jpg',
    category: 'core',
  },
  {
    name: 'Sadeem Arshad Abbasi',
    title: 'COMMUNICATION EXECUTIVE',
    description: 'ICA (Stats & Computer); communication executive handling client coordination and admin support.',
    photoUrl: 'https://i.ibb.co/tw09W93k/11.jpg',
    category: 'core',
  },
   {
    name: 'Riyan Ali Ch.',
    title: 'INTERN CORPORATE TAX',
    description: 'Intern in corporate tax assisting with documentation and client submissions.',
    photoUrl: 'https://i.ibb.co/t6ngMV9/2.jpg',
    category: 'core',
  },
  {
    name: 'Aiman Mukhtar',
    title: 'TRAINEE ITP',
    description: 'Trainee ITP supporting income tax filings and client correspondence.',
    photoUrl: 'https://i.postimg.cc/GhYQwQTG/New-staff.jpg',
    category: 'core',
  },
  {
    name: 'Arshad Ali',
    title: 'TRAINEE TAX & LEGAL',
    description: 'Trainee gaining exposure in tax, legal procedures, and case preparation.',
    photoUrl: 'https://i.ibb.co/6RMrS5TR/4.jpg',
    category: 'core',
  },
  {
    name: 'Ahmed Hassan Haider',
    title: 'INTERN TAX & CORPORATE',
    description: 'Intern in tax and corporate services supporting legal filings and compliance.',
    photoUrl: 'https://i.ibb.co/xKGp6V9y/1.jpg',
    category: 'core',
  },
  {
    name: 'Abid Hussain',
    title: 'OFFICE ASSISTANT',
    description: 'Office assistant providing operational and administrative support across departments.',
    photoUrl: 'https://i.ibb.co/LhS5GfRr/3.jpg',
    category: 'core',
  },
];
