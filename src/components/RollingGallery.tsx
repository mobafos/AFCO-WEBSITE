'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const galleryItems = [
  { id: '1', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484845024_1038438771640404_236240695099399620_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_ohc=o53slyacpqcQ7kNvwGjm2LI&_nc_oc=AdmBKvy3cVYhMMj9NzgZC8pPiN343ciXGZrnYb_xrPmwrgRQukuMdcRWnwCePZHefGVF4Bi_3fQ3IdGZMtIvbuBQ&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=J8PqaPCKPP20sm8DvJOXUQ&oh=00_AfQltS-U_sFtsD2dnph-5pZTg8eNz9wSUQrECUx7y_VZBw&oe=686F091C', url: '#', hint: 'office meeting' },
  { id: '2', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484870326_1035183348632613_974962908880681514_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=gkROiBE9u7kQ7kNvwFpIqjF&_nc_oc=AdkrXKMu3FVenS8EtiIzQ0skbTzTSSk75oy25YMLH4IcM6YEmUdlP_x1La_ErfweiQ33UT99Bws3T99jhUD8nf0V&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=DmrQ3NjV8a1d2hIYM_TehQ&oh=00_AfQerS4hh42D5HUvmuR7rporZtIf_cPAb1riAHaIZ197YQ&oe=686F02CE', url: '#', hint: 'group photo' },
  { id: '3', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484519559_1033784772105804_4705013213373777116_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=p302PzaJvFIQ7kNvwEwB4Tz&_nc_oc=AdmY8H8Zb4mt0C3ZqjD4Do3LCc-8koRJmpmRCRfDnt4xFpI1L8735JFLoIDf8VOq5dlaa3PTTjgbwcPHTZ51s8n9&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=UHLSMEvk04h1PYNq_1x0pQ&oh=00_AfSzOUgqkwr-sA7wtTTItOSNx1gjrYMowhxMFFYV1p0v0Q&oe=686F0847', url: '#', hint: 'presentation event' },
  { id: '4', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484176192_1031996432284638_4030737682760964134_n.jpg?stp=c268.0.1065.1065a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=714c7a&_nc_ohc=SCARKE71y-wQ7kNvwEkR_UU&_nc_oc=AdnWJ4sHDJP4s3zqEQyReys3ivByyIP_z1X7H8w4eZ-w-uT1OLTP9qgmpo1lnfAjDKzgWxCx2QT7OsWIndTlI8lE&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=UHaqu5d0CUzQON8J2AN_3w&oh=00_AfRsDnoZIPGDcZnXZJezTB5MlQhfufeSwHLzzO5-vEr3kg&oe=686F0389', url: '#', hint: 'conference discussion' },
  { id: '5', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/481193749_9451095261616905_7119903863436775956_n.jpg?stp=c215.0.851.851a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=714c7a&_nc_ohc=nU15jMR4W_sQ7kNvwEce6zu&_nc_oc=Admjzs-AZc1KRdvn9arP6zUKFWhNMSPDy7HLbhTX-s3ZHtbiS0GAsGjsgKWJ8WvOKxm7EgnP-sIR7ruvm0arvhFZ&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=xxMFjvmGCNClsycYnbvTrg&oh=00_AfQ-cC-389g3TLbCD73gL11SDm6NbkuY5dkn6rsrtdg8YQ&oe=686EFA42', url: '#', hint: 'team award' },
  { id: '6', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/481898777_9506577302735367_5571073441225665194_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=IA1DSJn9BG0Q7kNvwEqApwk&_nc_oc=AdklqEJj5HSaVnxjg9l15bCf-y_ZETwJbogkUHdyKaRVvWI-XONXGlkFCY4qQ0gZU3v30ByGbHlzNTBNg1FnQQuC&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=Snjq4-Es30rzFw9QRs0Xlw&oh=00_AfSkZDdrbwGra_ZB5g9rg5drz-_zK4vWYoK4loAGyLg1rQ&oe=686F1C34', url: '#', hint: 'office collaboration' },
  { id: '7', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484049576_1031996585617956_3383938361546897913_n.jpg?stp=c268.0.1065.1065a_dst-jpg_s206x206_tt6&_nc_cat=111&ccb=1-7&_nc_sid=714c7a&_nc_ohc=yD4BOns3QSYQ7kNvwHubZWs&_nc_oc=AdlTfXZZ6GgKkpxdD3-kB-RdBPEukjtC63Le8z0Pg7ibDNlchP4P7nCbavcrrqg1EPRQo1czGa0LrLe9o-FgL7Er&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=jnPYml5UAdJlMcXInFTQ5Q&oh=00_AfRP6vmIeYDnJ6HVPO3Ln81WLO2zeJ_x8X67bCQDOlfRog&oe=686F062D', url: '#', hint: 'seminar speaker' },
  { id: '8', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485072791_1038440278306920_7693962305806040508_n.jpg?stp=c256.0.1536.1536a_cp6_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=50ad20&_nc_ohc=sxXCmeqaCQIQ7kNvwFWk1YG&_nc_oc=AdlNReu00YXv_4nXIlwHEiz3iKadap1M_KwYp0QslPCgP5fRTY7b8T5EmtCDRwjNpuXMkiYPooL6sCq-4fe2eM25&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=4unhfDQCmfyDzHbSGPxNbA&oh=00_AfQ-KJBhmt26c4SzZZiRJkY8BSpQ6IZ5xo7iXkDhWyHswA&oe=686EF8B2', url: '#', hint: 'business handshake' },
];

interface RollingGalleryProps {
  autoplay?: boolean;
  pauseOnHover?: boolean;
  speed?: number;
  className?: string;
}

const RollingGallery: React.FC<RollingGalleryProps> = ({
  autoplay = true,
  pauseOnHover = true,
  speed = 1,
  className,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number>();

  const duplicatedItems = [...galleryItems, ...galleryItems];

  const animateScroll = useCallback(() => {
    if (scrollerRef.current) {
      const scroller = scrollerRef.current;
      scroller.scrollLeft += speed;
      if (scroller.scrollLeft >= scroller.scrollWidth / 2) {
        scroller.scrollLeft = 0;
      }
    }
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, [speed]);

  const startScrolling = useCallback(() => {
    if (!autoplay || animationFrameId.current) return;
    animationFrameId.current = requestAnimationFrame(animateScroll);
  }, [autoplay, animateScroll]);

  const stopScrolling = useCallback(() => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = undefined;
    }
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleMouseEnter = () => {
      if (pauseOnHover) stopScrolling();
    };

    const handleMouseLeave = () => {
      if (pauseOnHover) startScrolling();
    };

    startScrolling();
    scroller.addEventListener('mouseenter', handleMouseEnter);
    scroller.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      stopScrolling();
      scroller.removeEventListener('mouseenter', handleMouseEnter);
      scroller.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [startScrolling, stopScrolling, pauseOnHover]);

  return (
    <section className={cn('bg-dark-navy py-20 sm:py-28', className)}>
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-headline font-bold text-center break-words">
                    <span className="text-accent">Visual Highlights of </span>
                    <span className="text-primary">AFCO LLP</span>
                </h2>
                <p className="text-gray-300 mt-4 text-xl max-w-3xl mx-auto">
                    Each image tells a story — explore key moments from our legal, tax, and corporate journey.
                </p>
            </div>
            <div
                ref={scrollerRef}
                className="w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]"
            >
                <div className="flex gap-4 sm:gap-8">
                    {duplicatedItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex-shrink-0 w-[260px] h-[360px] sm:w-[300px] sm:h-[400px] group">
                           <Link href={item.url} target="_blank" rel="noopener noreferrer" className="block relative w-full h-full rounded-lg overflow-hidden shadow-lg">
                                <Image
                                    src={item.img}
                                    alt={`Gallery image ${item.id}`}
                                    fill
                                    data-ai-hint={item.hint}
                                    className="object-cover w-full h-full transition-all duration-500 ease-in-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};

export default RollingGallery;
