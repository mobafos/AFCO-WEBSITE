import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from './ui/separator';

const partners = [
  {
    name: 'Muhammad Farid Khan (Late)',
    title: 'Founding Partner',
    photoUrl: 'https://placehold.co/400x400.png',
    description: 'Visionary founder who established the firm’s legacy of trust and excellence.',
    isLate: true,
  },
  {
    name: 'Asif Fareed',
    title: 'Senior Partner',
    photoUrl: 'https://placehold.co/400x400.png',
    description: 'Expert in multi-disciplinary tax and corporate advisory.',
  },
  {
    name: 'Shazia Fareed',
    title: 'Partner',
    photoUrl: 'https://placehold.co/400x400.png',
    description: 'Leads our corporate compliance and legal advisory divisions.',
  },
  {
    name: 'Atif Fareed',
    title: 'Partner',
    photoUrl: 'https://placehold.co/400x400.png',
    description: 'Specializes in financial consulting and client management.',
  },
];

const teamMembers = [
  { name: 'Ali Ahmed', title: 'Senior Tax Consultant', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Fatima Raza', title: 'Legal Associate', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Usman Khan', title: 'Accounts Manager', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Ayesha Malik', title: 'HR Specialist', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Bilal Hassan', title: 'Corporate Advisor', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Sana Javed', title: 'Junior Accountant', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Imran Mirza', title: 'IT Administrator', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Nida Abbasi', title: 'Communication Executive', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Saad Iqbal', title: 'Tax Associate', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Zainab Ali', title: 'Legal Intern', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Fahad Mehmood', title: 'Client Relations Officer', photoUrl: 'https://placehold.co/300x300.png' },
  { name: 'Hira Faisal', title: 'Administrative Head', photoUrl: 'https://placehold.co/300x300.png' },
];

const TeamSection = () => {
  return (
    <section id="team" className="bg-gray-50 py-20 sm:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-headline font-bold text-dark-navy">
            Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-muted-foreground mt-4 text-xl max-w-3xl mx-auto">
            Meet the dedicated professionals driving our success.
          </p>
        </div>

        {/* Partner Showcase */}
        <div className="mb-20">
          <h3 className="text-3xl font-headline font-bold text-accent text-center mb-12">
            Our Leadership
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {partners.map((partner) => (
              <Card key={partner.name} className="group overflow-hidden rounded-xl border-2 border-transparent transition-all duration-300 hover:border-primary hover:shadow-2xl hover:scale-[1.02]">
                <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
                  <div className="flex-shrink-0 relative">
                    <Image
                      src={partner.photoUrl}
                      alt={`Photo of ${partner.name}`}
                      width={120}
                      height={120}
                      className={cn(
                        'rounded-full object-cover border-4 border-white shadow-lg',
                        partner.isLate && 'filter grayscale'
                      )}
                      data-ai-hint="professional portrait"
                    />
                     <span className="absolute bottom-1 right-1 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Partner
                    </span>
                  </div>
                  <div className="text-center sm:text-left">
                    <h4 className="text-2xl font-headline font-bold text-dark-navy">{partner.name}</h4>
                    <p className="text-primary font-semibold">{partner.title}</p>
                    <p className="text-muted-foreground mt-2 text-sm">{partner.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <Separator className="my-16 bg-gray-200" />

        {/* Team Member Gallery */}
        <div>
           <h3 className="text-3xl font-headline font-bold text-accent text-center mb-12">
            Core Team Members
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group relative flex flex-col items-center text-center transition-all duration-300 hover:scale-105">
                 <div className="relative w-48 h-48">
                    <Image
                        src={member.photoUrl}
                        alt={`Photo of ${member.name}`}
                        width={200}
                        height={200}
                        className="rounded-xl object-cover shadow-lg transition-all duration-300 group-hover:shadow-primary/40 group-hover:shadow-xl"
                        data-ai-hint="professional portrait"
                    />
                    <div className="absolute inset-0 rounded-xl ring-4 ring-transparent transition-all duration-300 group-hover:ring-primary/50"></div>
                 </div>
                <div className="mt-4">
                  <h5 className="text-lg font-bold font-headline text-dark-navy">{member.name}</h5>
                  <p className="text-sm text-muted-foreground">{member.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TeamSection;
