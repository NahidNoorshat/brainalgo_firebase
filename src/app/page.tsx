import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SERVICES, PROJECTS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AIPersonalization } from '@/components/ai-personalization';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  
  return (
    <div className="flex flex-col flex-grow">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative z-10 max-w-4xl px-4 mx-auto animate-fade-in-up">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-headline">
            Quality, Precision, and Inventiveness in Software
          </h1>
          <p className="mt-6 text-lg leading-8 text-primary-foreground/80 max-w-2xl mx-auto">
            Brainalgoit is your dedicated partner in crafting exceptional digital experiences. From websites to mobile apps, we build solutions that drive results.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg">
              <Link href="/contact">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent text-white border-white hover:bg-white hover:text-primary">
              <Link href="/services">Our Services <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 bg-background">
        <div className="container max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Core Services</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We provide a full spectrum of digital services to bring your vision to life and grow your business.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Card key={service.slug} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <CardTitle className="mt-4 font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="portfolio" className="py-16 sm:py-24 bg-card">
         <div className="container max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Featured Projects</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A glimpse into the successful solutions we've delivered for our clients.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {PROJECTS.slice(0, 2).map((project) => {
              const projectImage = PlaceHolderImages.find(img => img.id === project.imageId);
              return (
                <Link href="/portfolio" key={project.id}>
                  <Card className="group overflow-hidden">
                    <div className="aspect-video overflow-hidden">
                       {projectImage && (
                        <Image
                          src={projectImage.imageUrl}
                          alt={projectImage.description}
                          width={600}
                          height={400}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          data-ai-hint={projectImage.imageHint}
                        />
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle>{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              );
            })}
          </div>
           <div className="mt-12 text-center">
            <Button asChild variant="link">
              <Link href="/portfolio">View All Projects <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* AI Personalization Section */}
      <section id="ai-personalization" className="py-16 sm:py-24 bg-background">
        <div className="container max-w-4xl">
          <AIPersonalization />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground">
        <div className="container max-w-7xl py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Ready to Start Your Project?</h2>
          <p className="mt-4 text-lg text-primary-foreground/80">Let's build something amazing together. Reach out to us today.</p>
          <div className="mt-8">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Request a Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
