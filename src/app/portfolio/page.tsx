import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PROJECTS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export const metadata = {
  title: 'Our Portfolio | Brainalgoit',
  description: 'Explore a selection of our successful projects, showcasing our expertise in website development, mobile apps, and more.',
};

export default function PortfolioPage() {
  return (
    <div className="bg-background flex-grow">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl text-center">
          <p className="text-base font-semibold text-accent">Our Work</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            Crafting Digital Excellence
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
            We take pride in our work. Here is a selection of projects that demonstrate our commitment to quality, innovation, and client success.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-16 md:pb-24">
        <div className="container max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {PROJECTS.map((project) => {
              const projectImage = PlaceHolderImages.find(img => img.id === project.imageId);
              return (
                <Card key={project.id} className="group flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  {project.url ? (
                    <Link href={project.url} target="_blank" rel="noopener noreferrer">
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
                    </Link>
                  ) : (
                    <div className="aspect-video overflow-hidden">
                      {projectImage && (
                        <Image
                          src={projectImage.imageUrl}
                          alt={projectImage.description}
                          width={600}
                          height={400}
                          className="object-cover w-full h-full"
                          data-ai-hint={projectImage.imageHint}
                        />
                      )}
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <Badge variant="secondary" className="w-fit">{project.service}</Badge>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{project.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
