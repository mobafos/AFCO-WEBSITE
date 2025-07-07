import Image from 'next/image';
import AnimatedSection from './AnimatedSection';

const affiliations = [
  { name: 'Prime Advisory Network Ltd. (UK)', logo: 'https://i.postimg.cc/FKzJNHRf/asd.png' },
  { name: 'RITBA', logo: 'https://i.postimg.cc/KjmPZzbT/10.png' },
  { name: 'Islamabad Bar Council', logo: 'https://i.postimg.cc/C5JjdgMQ/11.png' },
  { name: 'IHCBA', logo: 'https://i.postimg.cc/FFxbTjbV/12.png' },
  { name: 'Punjab Bar Council', logo: 'https://i.postimg.cc/sDDYqvwd/13.png' },
  { name: 'SECP', logo: 'https://i.postimg.cc/fRVxWpG8/15.png' },
  { name: 'RCCI', logo: 'https://i.postimg.cc/6pFC8zwt/16.png' },
];

const Affiliations = () => {
  return (
    <section className="py-20 sm:py-28 bg-dark-navy">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              <span className="text-primary">Affiliations & </span>
              <span className="text-accent">Memberships</span>
            </h2>
            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
              Our network and credentials reflect our commitment to global standards and local expertise.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-12">
            {affiliations.map(aff => (
              <div key={aff.name} className="text-center transition-transform duration-300 hover:scale-110">
                <Image src={aff.logo} alt={`${aff.name} Logo`} width={120} height={120} className="object-contain filter grayscale hover:grayscale-0 contrast-125 hover:contrast-100" data-ai-hint="logo company" />
                <p className="mt-2 text-sm font-semibold text-gray-400">{aff.name}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Affiliations;
