import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { COMPANY_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '@/lib/constants';

export const metadata = {
  title: 'Contact Us | Brainalgoit',
  description: 'Get in touch with the Brainalgoit team to discuss your project. We\'re here to help you build the future.',
};

export default function ContactPage() {
  return (
    <div className="bg-background flex-grow">
       <section className="py-16 md:py-24">
        <div className="container max-w-7xl text-center">
          <p className="text-base font-semibold text-accent">Get In Touch</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            Let&apos;s Build Something Great Together
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
            Have a project in mind or just want to say hello? We&apos;d love to hear from you. Fill out the form below or use our contact details to reach out.
          </p>
        </div>
      </section>
      
      <section className="pb-16 md:pb-24">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 bg-card p-8 rounded-lg shadow-lg">
            <div className="space-y-8">
              <h2 className="text-2xl font-bold font-headline">Contact Information</h2>
              <p className="text-muted-foreground">
                Our team is available to answer your questions and discuss your needs.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Our Office</h3>
                    <p className="text-muted-foreground">{COMPANY_ADDRESS}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email Us</h3>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="text-muted-foreground hover:text-primary transition-colors">{CONTACT_EMAIL}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 bg-primary/10 text-primary p-3 rounded-full">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Call Us</h3>
                    <a href={`tel:${CONTACT_PHONE}`} className="text-muted-foreground hover:text-primary transition-colors">{CONTACT_PHONE}</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-background p-8 rounded-lg border">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
