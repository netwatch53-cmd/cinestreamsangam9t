import { cn } from '@/lib/utils';
import React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <div className="flex items-center justify-center group">
      <svg
        width="150"
        height="40"
        viewBox="0 0 150 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn('w-auto h-7 transition-all duration-300', className)}
        {...props}
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--primary) / 0.5)" />
          </linearGradient>
          <filter id="logo-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g>
          {/* Play Icon Shape */}
          <path
            d="M10 5 L 30 20 L 10 35 Z"
            fill="url(#logo-gradient)"
            className="transition-all duration-500 group-hover:opacity-80"
            style={{ filter: 'url(#logo-glow)' }}
          />

          <text
            x="42"
            y="29"
            fontFamily="var(--font-headline)"
            fontSize="24"
            fontWeight="bold"
            className="fill-foreground transition-all duration-300 group-hover:fill-white"
          >
            CineStream
          </text>
        </g>
      </svg>
    </div>
  );
};

export default Logo;
