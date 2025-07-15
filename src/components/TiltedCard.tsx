
'use client';

import type { FC, MouseEvent, ReactNode } from 'react';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface TiltedCardProps {
  children?: ReactNode;
  overlayContent?: ReactNode;
  imageSrc?: string;
  imageObjectPosition?: string;
  containerHeight?: string;
  containerWidth?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  displayOverlayContent?: boolean;
  className?: string;
}

const TiltedCard: FC<TiltedCardProps> = ({
  children,
  overlayContent,
  imageSrc,
  imageObjectPosition,
  containerHeight = '280px',
  containerWidth = '100%',
  rotateAmplitude = 10,
  scaleOnHover = 1.05,
  displayOverlayContent = true,
  className,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xRotate = -rotateAmplitude * ((mouseY - height / 2) / height);
    const yRotate = rotateAmplitude * ((mouseX - width / 2) / width);

    setRotate({ x: xRotate, y: yRotate });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const scale = isHovered ? scaleOnHover : 1;
  const transform = `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(${scale})`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        height: containerHeight,
        width: containerWidth,
        transform: transform,
        transformStyle: 'preserve-3d',
      }}
      className={cn(
        'group relative rounded-lg',
        'transition-transform duration-300 ease-out',
        'bg-card border border-border',
        'shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/50',
        'overflow-hidden transform-gpu',
        className
      )}
    >
      {imageSrc && (
        <>
          <Image
            src={imageSrc}
            alt=""
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            style={{ objectPosition: imageObjectPosition }}
            data-ai-hint="taxation legal"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        </>
      )}

      <div className="absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-300 group-hover:opacity-0">
        {children}
      </div>
      {displayOverlayContent && (
        <div
          className={cn(
            'absolute inset-0 bg-primary/50 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-primary-foreground',
            'opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg'
          )}
        >
          {overlayContent}
        </div>
      )}
    </div>
  );
};

export default TiltedCard;
