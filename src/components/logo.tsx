import { cn } from '@/lib/utils';
import React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <div className="flex items-center justify-center">
      <svg
        width="150"
        height="40"
        viewBox="0 0 150 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn('w-auto h-8', className)}
        {...props}
      >
        <path
          d="M10 5 L 20 5 L 20 35 L 10 35 Z M 25 5 L 35 5 L 35 35 L 25 35 Z M 15 20 L 25 15 L 25 25 Z"
          className="fill-primary"
        />
        <text
          x="42"
          y="29"
          fontFamily="var(--font-headline)"
          fontSize="24"
          fontWeight="bold"
          className="fill-foreground"
        >
          CineStream
        </text>
      </svg>
    </div>
  );
};

export default Logo;
