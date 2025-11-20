import Link from 'next/link';
import { Facebook, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Logo } from '@/components/logo';
import { NAV_LINKS, CONTACT_EMAIL, CONTACT_PHONE, COMPANY_ADDRESS } from '@/lib/constants';
import { SERVICES } from '@/lib/data';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Delivering inventive software solutions with quality and precision.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase font-headline">Navigation</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase font-headline">Services</h3>
            <ul className="mt-4 space-y-2">
              {SERVICES.map(service => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase font-headline">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="ml-3 text-sm text-muted-foreground">{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <a href={`tel:${CONTACT_PHONE}`} className="ml-3 text-sm text-muted-foreground hover:text-primary transition-colors">{CONTACT_PHONE}</a>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="ml-3 text-sm text-muted-foreground hover:text-primary transition-colors">{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Brainalgoit. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
