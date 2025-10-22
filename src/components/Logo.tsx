import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        width="32"
        height="32"
        rx="8"
        className="fill-current text-primary"
      />
      <path
        d="M10 10H16C18.2091 10 20 11.7909 20 14V14C20 16.2091 18.2091 18 16 18H10V10Z"
        className="fill-current text-primary-foreground"
      />
      <path
        d="M14 14H22V22H14V14Z"
        className="fill-current text-primary-foreground/80"
      />
    </svg>
  );
}
