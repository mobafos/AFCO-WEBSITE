import React from 'react';
import Image from 'next/image';

const LOGO_URLS = [
  "https://i.postimg.cc/FKzJNHRf/asd.png",
  "https://i.postimg.cc/KjmPZzbT/10.png",
  "https://i.postimg.cc/C5JjdgMQ/11.png",
  "https://i.postimg.cc/FFxbTjbV/12.png",
  "https://i.postimg.cc/sDDYqvwd/13.png",
  "https://i.postimg.cc/rFn1kMPd/14.png",
  "https://i.postimg.cc/fRVxWpG8/15.png",
  "https://i.postimg.cc/6pFC8zwt/16.png",
  "https://i.postimg.cc/s2S77SDS/17.png",
  "https://i.postimg.cc/BQMgnxXn/2.png",
  "https://i.postimg.cc/RhTTftdG/3.png",
  "https://i.postimg.cc/2jdGPpYv/4.png",
  "https://i.postimg.cc/nrxkC24C/5.png",
  "https://i.postimg.cc/y8GyFshq/6.png",
  "https://i.postimg.cc/6QGLcgz8/7.png",
  "https://i.postimg.cc/0QRGBnHc/8.png",
  "https://i.postimg.cc/B6T59Frs/9.png"
];

const LOGOS = LOGO_URLS.map((url, index) => (
    <Image key={index} src={url} alt={`Client logo ${index + 1}`} width={240} height={100} className="object-contain" />
));


const ClientLogos: React.FC = () => {
  const extendedLogos = [...LOGOS, ...LOGOS];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-center text-sm font-bold uppercase text-gray-300 tracking-widest mb-8">
        Trusted by leading companies
      </h2>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex animate-scroll-x hover:[animation-play-state:paused]">
          {extendedLogos.map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center h-32 text-gray-400 hover:text-white transition-colors">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;
