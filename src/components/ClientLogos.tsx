import React from 'react';
import Image from 'next/image';

const LOGOS = [
  <Image key="fhc" src="https://i.postimg.cc/Vk7N3LLd/1537268984-removebg-preview.png" alt="FHC Logo" width={140} height={40} className="object-contain" />,
  <svg key="1" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M35.132 32.5H2.431V7.5H35.132V0H0V40H35.132V32.5Z" fill="currentColor"/><path d="M72.632 0H107.563V7.5H75.063V16.25H102.694V23.75H75.063V32.5H107.563V40H70.199V0H72.632Z" fill="currentColor"/><path d="M140 40H104.868L122.434 20L104.868 0H140L122.434 20L140 40Z" fill="currentColor"/></svg>,
  <svg key="2" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40 20C40 31.0457 31.0457 40 20 40C8.9543 40 0 31.0457 0 20C0 8.9543 8.9543 0 20 0C31.0457 0 40 8.9543 40 20ZM32.5 20C32.5 13.0964 26.9036 7.5 20 7.5C13.0964 7.5 7.5 13.0964 7.5 20C7.5 26.9036 13.0964 32.5 20 32.5C26.9036 32.5 32.5 26.9036 32.5 20Z" fill="currentColor"/><path d="M120 0H140L120 40H100L120 0Z" fill="currentColor"/><path d="M70 0H90L70 40H50L70 0Z" fill="currentColor"/></svg>,
  <svg key="3" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M28.434 20L10.868 40H40L22.434 20L40 0H10.868L28.434 20Z" fill="currentColor"/><path d="M0 40V0H7.5V40H0Z" fill="currentColor"/><path d="M100 0H140V7.5H107.5V16.25H135V23.75H107.5V32.5H140V40H100V0Z" fill="currentColor"/><path d="M50 0H90V7.5H57.5V32.5H90V40H50V0Z" fill="currentColor"/></svg>,
  <svg key="4" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 40V0H30L40 20L30 40H0ZM7.5 32.5H24.368L30.618 20L24.368 7.5H7.5V32.5Z" fill="currentColor"/><path d="M50 40V0H80L90 20L80 40H50ZM57.5 32.5H74.368L80.618 20L74.368 7.5H57.5V32.5Z" fill="currentColor"/><path d="M100 40V0H130L140 20L130 40H100ZM107.5 32.5H124.368L130.618 20L124.368 7.5H107.5V32.5Z" fill="currentColor"/></svg>,
  <svg key="5" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 40V0H7.5V16.25H32.5V0H40V40H32.5V23.75H7.5V40H0Z" fill="currentColor"/><path d="M50 40V0H85L70 20L85 40H76.868L65.618 25.75L57.5 40H50Z" fill="currentColor"/><path d="M100 40V0H140V7.5H107.5V16.25H135V23.75H107.5V32.5H140V40H100V0Z" fill="currentColor"/></svg>,
  <svg key="6" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0H20V20H0V0Z" fill="currentColor"/><path d="M25 0H45V20H25V0Z" fill="currentColor" transform="skewX(-15)"/><path d="M55 0 L65 20 L75 0 L85 20 L75 40 L65 20 L55 40 L45 20 Z" fill="currentColor"/><path d="M90 40 C112.091 40 130 22.0914 130 0 L90 0V40Z" fill="currentColor"/></svg>,
  <svg key="7" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="20" fill="currentColor"/><path d="M50 0h20l-10 20-10 20h20l10-20 10 20h20l-30-40z" fill="currentColor"/><path d="M110 0 L140 0 L140 40 L110 40 Z" fill="currentColor"/></svg>,
  <svg key="8" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0 L40 0 L20 20 Z" fill="currentColor"/><path d="M50 0 L90 0 L70 20 Z" fill="currentColor"/><path d="M100 0 L140 0 L120 20 Z" fill="currentColor"/><path d="M20 20 L0 40 L40 40 Z" fill="currentColor"/><path d="M70 20 L50 40 L90 40 Z" fill="currentColor"/><path d="M120 20 L100 40 L140 40 Z" fill="currentColor"/></svg>,
  <svg key="9" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="40" height="40" rx="20" fill="currentColor"/><rect x="50" y="0" width="40" height="40" fill="currentColor"/><rect x="100" y="0" width="40" height="40" rx="5" fill="currentColor"/></svg>,
  <svg key="10" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 0 L0 20 L10 40 H30 L40 20 L30 0 Z" fill="currentColor"/><path d="M60 0 L50 20 L60 40 H80 L90 20 L80 0 Z" fill="currentColor"/><path d="M110 0 L100 20 L110 40 H130 L140 20 L130 0 Z" fill="currentColor"/></svg>,
  <svg key="11" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20,0 C31.045695,0 40,8.954305 40,20 C40,31.045695 31.045695,40 20,40 C8.954305,40 0,31.045695 0,20 C0,8.954305 8.954305,0 20,0 Z M70 0 L70 40 L90 20Z" fill="currentColor"/><path d="M100 0 L140 20 L100 40 Z" fill="currentColor"/></svg>,
  <svg key="12" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0 L40 40 M40 0 L0 40" stroke="currentColor" strokeWidth="4"/><path d="M60 0 V40 H80 V0 Z M100 0 V40 H120 V0 Z" fill="currentColor"/></svg>,
  <svg key="13" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 0 L40 0 L40 20 L20 20 Z" fill="currentColor"/><path d="M0 20 L20 20 L20 40 L0 40 Z" fill="currentColor"/><path d="M70 20 a20,20 0 1,0 40,0 a20,20 0 1,0 -40,0" fill="currentColor"/></svg>,
  <svg key="14" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0 L20 40 L40 0 L20 20Z" fill="currentColor"/><path d="M50 0 L70 40 L90 0 L70 20Z" fill="currentColor"/><path d="M100 0 L120 40 L140 0 L120 20Z" fill="currentColor"/></svg>,
  <svg key="15" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="10" width="20" height="20" fill="currentColor"/><rect x="30" y="10" width="20" height="20" fill="currentColor"/><rect x="60" y="10" width="20" height="20" fill="currentColor"/><rect x="90" y="10" width="20" height="20" fill="currentColor"/><rect x="120" y="10" width="20" height="20" fill="currentColor"/></svg>,
  <svg key="16" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40ZM20 32.5C26.9036 32.5 32.5 26.9036 32.5 20C32.5 13.0964 26.9036 7.5 20 7.5C13.0964 7.5 7.5 13.0964 7.5 20C7.5 26.9036 13.0964 32.5 20 32.5Z" fill="currentColor"/><path d="M70 40C81.0457 40 90 31.0457 90 20C90 8.9543 81.0457 0 70 0C58.9543 0 50 8.9543 50 20C50 31.0457 58.9543 40 70 40Z" fill="currentColor"/><path d="M120 40C131.046 40 140 31.0457 140 20C140 8.9543 131.046 0 120 0C108.954 0 100 8.9543 100 20C100 31.0457 108.954 40 120 40ZM120 32.5C126.904 32.5 132.5 26.9036 132.5 20C132.5 13.0964 126.904 7.5 120 7.5C113.096 7.5 107.5 13.0964 107.5 20C107.5 26.9036 113.096 32.5 120 32.5Z" fill="currentColor"/></svg>,
  <svg key="17" width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0 H40 V40 H0 Z" fill="none" stroke="currentColor" strokeWidth="4"/><path d="M50 0 L90 0 L70 40 Z" fill="currentColor"/><path d="M100 20 L120 0 L140 20 L120 40 Z" fill="currentColor"/></svg>,
];

const ClientLogos: React.FC = () => {
  const extendedLogos = [...LOGOS, ...LOGOS];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-center text-sm font-bold uppercase text-gray-300 tracking-widest mb-8">
        Trusted by leading companies
      </h2>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex animate-scroll-x">
          {extendedLogos.map((logo, index) => (
            <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center h-12 text-gray-400 hover:text-white transition-colors">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientLogos;
