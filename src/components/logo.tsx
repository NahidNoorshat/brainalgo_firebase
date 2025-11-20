import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} aria-label="Brainalgoit Home">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary"
      >
        <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.51.74 2.83 1.87 3.65A4.5 4.5 0 0 0 12 13.5a4.5 4.5 0 0 0 4.63-3.35c1.13-.82 1.87-2.14 1.87-3.65A4.5 4.5 0 0 0 12 2Z" />
        <path d="M12 13.5V22" />
        <path d="M17 18h-2.5" />
        <path d="M9.5 18H7" />
        <path d="M12 13.5c-5 0-7 2-7 5" />
        <path d="M12 13.5c5 0 7 2 7 5" />
      </svg>
      <span className="hidden text-xl font-bold font-headline text-primary sm:inline-block">
        Brainalgoit
      </span>
    </Link>
  );
}
