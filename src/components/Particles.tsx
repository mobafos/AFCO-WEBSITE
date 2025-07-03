'use client';

import React, { useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface ParticlesProps {
  particleColors?: string[];
  particleCount?: number;
  particleSpread?: number;
  speed?: number;
  particleBaseSize?: number;
  moveParticlesOnHover?: boolean;
  alphaParticles?: boolean;
  disableRotation?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

const Particles: React.FC<ParticlesProps> = ({
  particleColors = ['#000000'],
  particleCount = 50,
  particleSpread = 50,
  speed = 0.5,
  particleBaseSize = 2,
  moveParticlesOnHover = false,
  alphaParticles = true,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesArray = useRef<Particle[]>([]);
  const mouse = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameId = useRef<number>();

  const createParticles = useCallback((width: number, height: number) => {
    particlesArray.current = [];
    for (let i = 0; i < particleCount; i++) {
      const radius = Math.random() * particleBaseSize + 1;
      const x = Math.random() * (width - radius * 2) + radius;
      const y = Math.random() * (height - radius * 2) + radius;
      const vx = (Math.random() - 0.5) * speed;
      const vy = (Math.random() - 0.5) * speed;
      const color = particleColors[Math.floor(Math.random() * particleColors.length)];
      const alpha = alphaParticles ? Math.random() * 0.7 : 0.05;

      particlesArray.current.push({ x, y, vx, vy, radius, color, alpha });
    }
  }, [particleCount, particleBaseSize, speed, particleColors, alphaParticles]);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.current.length; i++) {
        const p = particlesArray.current[i];
        
        p.x += p.vx;
        p.y += p.vy;

        if (p.x + p.radius > canvas.width || p.x - p.radius < 0) p.vx = -p.vx;
        if (p.y + p.radius > canvas.height || p.y - p.radius < 0) p.vy = -p.vy;
        
        if (moveParticlesOnHover && mouse.current.x !== null && mouse.current.y !== null) {
            const dx = mouse.current.x - p.x;
            const dy = mouse.current.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < particleSpread + p.radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (particleSpread - distance) / particleSpread;
                const directionX = forceDirectionX * force * speed * 5;
                const directionY = forceDirectionY * force * speed * 5;
                p.x -= directionX;
                p.y -= directionY;
            }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, false);
        const r = parseInt(p.color.slice(1, 3), 16);
        const g = parseInt(p.color.slice(3, 5), 16);
        const b = parseInt(p.color.slice(5, 7), 16);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha})`;
        ctx.fill();
    }
    
    animationFrameId.current = requestAnimationFrame(animate);
  }, [moveParticlesOnHover, particleSpread, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeObserver = new ResizeObserver(entries => {
        for (let entry of entries) {
            const { width, height } = entry.contentRect;
            canvas.width = width;
            canvas.height = height;
            createParticles(width, height);
        }
    });

    resizeObserver.observe(container);
    
    if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
    }
    animate();

    const handleMouseMove = (event: MouseEvent) => {
      if (moveParticlesOnHover) {
        const rect = canvas.getBoundingClientRect();
        mouse.current.x = event.clientX - rect.left;
        mouse.current.y = event.clientY - rect.top;
      }
    };
    
    const handleMouseLeave = () => {
        mouse.current.x = null;
        mouse.current.y = null;
    }

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      resizeObserver.disconnect();
      if(animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      if (container) {
          container.removeEventListener('mousemove', handleMouseMove);
          container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [createParticles, animate, moveParticlesOnHover]);

  return (
    <div ref={containerRef} className={cn("absolute inset-0 w-full h-full -z-10", className)}>
        <canvas ref={canvasRef} className="w-full h-full" />
    </div>
    );
};

export default Particles;
