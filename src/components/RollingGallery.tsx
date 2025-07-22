
'use client';

import React, { useEffect, useRef, useCallback, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const galleryItems = [
  { id: '1', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485797995_1039290388221909_1070663149933072367_n.jpg?stp=c66.0.390.390a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=714c7a&_nc_ohc=5YMEbjkVG8AQ7kNvwFOCiXc&_nc_oc=AdnVGRdwG5MFKZwY5MYbVZzAwzpgqUGCFmH0ZvbUTQUAcVjRpagiqP41WkNviWt7g1o4yirWqpeSpM4HaFZVNoSE&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=SHCiQm4uNpTXYHdVxkDozg&oh=00_AfQnc_2gwMxFzFL8Lld8i1OIDt_Nq6NFg5YCPEELul2D6w&oe=687AB3CA', url: '#', hint: 'office meeting' },
  { id: '2', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485374107_1038440201640261_7309574701847867645_n.jpg?stp=c256.0.1536.1536a_cp6_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=50ad20&_nc_ohc=ZofHn9aN6MkQ7kNvwEIiEdV&_nc_oc=AdlVFmi4BINwpxjN9xEgeScPnBN1EKdsUuCmKbYMpOlQXRNP77tOlb-Ce6JjGHDt8yMMpzyxzoSbQi8D7EdZowAY&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=VvYjLDj1IYyH5dMKqjZCkw&oh=00_AfQGPpBw7mVOrOAA4r-nUyg6exXE7LXe9hTdDIqBFaLU9A&oe=687AB0C6', url: '#', hint: 'group photo' },
  { id: '3', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485362937_1038438894973725_1149129265247630933_n.jpg?stp=c256.0.1536.1536a_cp6_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=50ad20&_nc_ohc=n0OzgiIRRkUQ7kNvwEx8McQ&_nc_oc=Adk0vGEUSxQv_uxVrPWtYPvUlwB2nF-h8F8ZmEycKBRNbLHZ-RZOMMIrQ6knhvnQowGCo2eVoDv-Bd-g4i_Rj2zC&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=_UliwAsXPDs1nV7PbYkxkw&oh=00_AfSsFX5OQkpcKz-0c_4MR8714O4fTvggK-9Zw3KHO-9Qeg&oe=687A9833', url: '#', hint: 'presentation event' },
  { id: '4', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485769293_1038438941640387_4064045905553382034_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=50ad20&_nc_ohc=3eOpPk-sSpEQ7kNvwHtNar6&_nc_oc=Adk6BHciECAreH4VAs6jhFUc7BRBT5VO46np4L76ZwtkB39JNXIxr_TI4OgV51d1juwdEc1Gru-o-htR-5NgzX0F&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=5U2ct7LYpPuwrNOzno-Bhg&oh=00_AfSTB-hOOj-pcAKEJt-B9M0iiTOKYl3pZCiUNDfE8ZWZ_g&oe=687AB696', url: '#', hint: 'conference discussion' },
  { id: '5', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/505134258_24151156867821500_2436006762722329814_n.jpg?stp=c256.0.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=107&ccb=1-7&_nc_sid=714c7a&_nc_ohc=Rtxm8XVRM5kQ7kNvwE8J1-m&_nc_oc=AdnySjGyTh9JohMjbcQiEPYDiZYkuqXuQ2g_UW932wIdpbd9wz6W56SQJYglxAZSL4AJeceAgZNUK6mmwe7XvgR6&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=NZQQJJv46Igar6QBsEIkeA&oh=00_AfQVPECYLOQg_wKjBUrFdXcFczVM0Eb8FEDcYZPxTSO6Lg&oe=687A94E9', url: '#', hint: 'team award' },
  { id: '6', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484814031_1035183431965938_1450820443475945415_n.jpg?stp=c256.0.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=714c7a&_nc_ohc=FE7Dc-WC_u4Q7kNvwH8YXf8&_nc_oc=AdnHbgD-N7PsKDFvDgk8hi517lktUXVHhH30UhATanLoSUk3o-8am2gJIjSz7Y1MVgUSaVP2ibqy2zkSmcGvKNdt&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=keN-6OLPAzteZIbtGXY4oA&oh=00_AfRh6RE3z5Ry2l04psqk8RbZfAcweNuWch0Ppyu1YZWVww&oe=687AB7F1', url: '#', hint: 'office collaboration' },
  { id: '7', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484870326_1035183348632613_974962908880681514_n.jpg?stp=c256.0.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=714c7a&_nc_ohc=sYu1aYIx3qMQ7kNvwH9U2hD&_nc_oc=Adk4d-wynCvmauF0euA5xgxBi1w_dUv3Cgt9_oifnuO6xWkd698DtUOzkTnqRNeSnRvjT3dPOws2oBc2QY9Jyl_2&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=kyi2qSwLO58k5RNT96FDzg&oh=00_AfS-xJN7VG5FZhe7wJoUFZZhfJtoSzMzt_qXNxr6TxBIgA&oe=687AA80E', url: '#', hint: 'seminar speaker' },
  { id: '8', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484871669_1035183378632610_4574652693747885181_n.jpg?stp=c0.169.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=105&ccb=1-7&_nc_sid=714c7a&_nc_ohc=yErKVHOxRZ4Q7kNvwFOvCMb&_nc_oc=AdmTd19Ix8oyBCPFrjhNPU9CGeoW7IKIR8MqGY134QuC6LSzS-qEcDk6AMXb7uudLTrwtZr1soxdUf0urXnNuEpe&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=kyi2qSwLO58k5RNT96FDzg&oh=00_AfT74lE0zudPOrZBNBWLKfuMJLShrAW1zyLz07wLrpY7MQ&oe=687ABC4A', url: '#', hint: 'business handshake' },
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
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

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

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;
    stopScrolling();
    setIsDragging(true);
    setStartX(e.pageX - scrollerRef.current.offsetLeft);
    setScrollLeft(scrollerRef.current.scrollLeft);
    scrollerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseLeave = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
    startScrolling();
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (scrollerRef.current) scrollerRef.current.style.cursor = 'grab';
    startScrolling();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollerRef.current.offsetLeft;
    const walk = (x - startX) * 2; //scroll-fast
    scrollerRef.current.scrollLeft = scrollLeft - walk;
  };
  
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleMouseEnter = () => {
      if (pauseOnHover) stopScrolling();
    };

    const handleMouseLeave = () => {
      if (pauseOnHover && !isDragging) startScrolling();
    };

    startScrolling();
    scroller.addEventListener('mouseenter', handleMouseEnter);
    scroller.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      stopScrolling();
      scroller.removeEventListener('mouseenter', handleMouseEnter);
      scroller.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [startScrolling, stopScrolling, pauseOnHover, isDragging]);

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
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                onTouchStart={(e) => handleMouseDown(e as any)}
                onTouchMove={(e) => handleMouseMove(e as any)}
                onTouchEnd={handleMouseUp}
                className={cn(
                    "w-full overflow-x-auto hide-scrollbar [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]",
                    "cursor-grab select-none"
                )}
            >
                <div className="flex gap-4 sm:gap-8">
                    {duplicatedItems.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex-shrink-0 w-[260px] h-[360px] sm:w-[300px] sm:h-[400px] group pointer-events-none">
                           <Link href={item.url} target="_blank" rel="noopener noreferrer" className="block relative w-full h-full rounded-lg overflow-hidden shadow-lg pointer-events-auto">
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


    