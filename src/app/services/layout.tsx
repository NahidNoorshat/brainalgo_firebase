'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container max-w-7xl py-8 md:py-12 flex-grow">
      <div className="grid md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="sticky top-24">
            <h2 className="text-lg font-bold font-headline mb-4">Our Services</h2>
            <nav className="flex flex-col space-y-1">
              {SERVICES.map(service => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === `/services/${service.slug}`
                      ? "bg-primary/10 text-primary"
                      : "hover:bg-accent/50 hover:text-accent-foreground/80 text-muted-foreground"
                  )}
                >
                  {service.title}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
        <main className="md:col-span-3">
          {children}
        </main>
      </div>
    </div>
  );
}
