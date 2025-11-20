import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} | Brainalgoit Services`,
    description: service.description,
  };
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceImage = PlaceHolderImages.find(img => img.id === service.imageId);

  return (
    <article className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight font-headline">{service.title}</h1>
        <p className="text-lg text-muted-foreground">{service.description}</p>
      </div>
      
      {serviceImage && (
        <div className="relative aspect-video overflow-hidden rounded-lg shadow-md">
          <Image
            src={serviceImage.imageUrl}
            alt={serviceImage.description}
            fill
            className="object-cover"
            data-ai-hint={serviceImage.imageHint}
          />
        </div>
      )}

      <div className="prose prose-lg max-w-none text-foreground prose-headings:font-headline">
        <p>{service.longDescription}</p>
      </div>

      <div className="pt-8">
        <Button asChild size="lg">
          <Link href="/contact">Get a Quote for {service.title} <ArrowRight className="ml-2 h-5 w-5" /></Link>
        </Button>
      </div>
    </article>
  );
}
