import React from 'react';

const LOGOS = [
  <svg key="1" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M35.132 32.5H2.431V7.5H35.132V0H0V40H35.132V32.5Z" fill="currentColor"/><path d="M72.632 0H107.563V7.5H75.063V16.25H102.694V23.75H75.063V32.5H107.563V40H70.199V0H72.632Z" fill="currentColor"/><path d="M140 40H104.868L122.434 20L104.868 0H140L122.434 20L140 40Z" fill="currentColor"/></svg>,
  <svg key="2" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40 20C40 31.0457 31.0457 40 20 40C8.9543 40 0 31.0457 0 20C0 8.9543 8.9543 0 20 0C31.0457 0 40 8.9543 40 20ZM32.5 20C32.5 13.0964 26.9036 7.5 20 7.5C13.0964 7.5 7.5 13.0964 7.5 20C7.5 26.9036 13.0964 32.5 20 32.5C26.9036 32.5 32.5 26.9036 32.5 20Z" fill="currentColor"/><path d="M120 0H140L120 40H100L120 0Z" fill="currentColor"/><path d="M70 0H90L70 40H50L70 0Z" fill="currentColor"/></svg>,
  <svg key="3" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28.434 20L10.868 40H40L22.434 20L40 0H10.868L28.434 20Z" fill="currentColor"/><path d="M0 40V0H7.5V40H0Z" fill="currentColor"/><path d="M100 0H140V7.5H107.5V16.25H135V23.75H107.5V32.5H140V40H100V0Z" fill="currentColor"/><path d="M50 0H90V7.5H57.5V32.5H90V40H50V0Z" fill="currentColor"/></svg>,
  <svg key="4" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 40V0H30L40 20L30 40H0ZM7.5 32.5H24.368L30.618 20L24.368 7.5H7.5V32.5Z" fill="currentColor"/><path d="M50 40V0H80L90 20L80 40H50ZM57.5 32.5H74.368L80.618 20L74.368 7.5H57.5V32.5Z" fill="currentColor"/><path d="M100 40V0H130L140 20L130 40H100ZM107.5 32.5H124.368L130.618 20L124.368 7.5H107.5V32.5Z" fill="currentColor"/></svg>,
  <svg key="5" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 40V0H7.5V16.25H32.5V0H40V40H32.5V23.75H7.5V40H0Z" fill="currentColor"/><path d="M50 40V0H85L70 20L85 40H76.868L65.618 25.75L57.5 40H50Z" fill="currentColor"/><path d="M100 40V0H140V7.5H107.5V16.25H135V23.75H107.5V32.5H140V40H100V0Z" fill="currentColor"/></svg>,
];

const ClientLogos: React.FC = () => {
  const extendedLogos = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-center text-sm font-bold uppercase text-muted-foreground tracking-widest mb-8">
        Trusted by leading companies
      </h2>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex animate-scroll-x">
          {extendedLogos.map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center h-12 text-muted-foreground hover:text-foreground transition-colors">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;
