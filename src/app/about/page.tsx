import Image from 'next/image';
import { CheckCircle, Target, Users, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TEAM_MEMBERS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata = {
  title: 'About Us | Brainalgoit',
  description: 'Learn about the mission, values, and team behind Brainalgoit\'s inventive software solutions.',
};

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us-image');

  return (
    <div className="bg-background flex-grow">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl text-center">
          <p className="text-base font-semibold text-accent">Our Story</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            Driven by Innovation, Defined by Quality
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
            At Brainalgoit, we are a collective of thinkers, creators, and problem-solvers dedicated to pushing the boundaries of digital technology. Our journey is one of continuous learning and a relentless pursuit of excellence.
          </p>
        </div>
      </section>

      {/* Image Section */}
      {aboutImage && (
        <section className="container max-w-7xl">
          <div className="aspect-video md:aspect-[2.4/1] overflow-hidden rounded-lg shadow-lg">
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={1200}
              height={500}
              className="object-cover w-full h-full"
              data-ai-hint={aboutImage.imageHint}
            />
          </div>
        </section>
      )}

      {/* Mission & Vision Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2">
                <Target className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-bold font-headline">Our Mission</h2>
              </div>
              <p className="text-muted-foreground">
                To empower businesses with innovative and reliable software solutions that drive growth, enhance efficiency, and create lasting value. We strive to be a trusted technology partner for our clients, delivering excellence in every line of code.
              </p>
            </div>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2">
                <Eye className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-bold font-headline">Our Vision</h2>
              </div>
              <p className="text-muted-foreground">
                To be a leading force in the digital transformation landscape, recognized for our creativity, technical expertise, and unwavering commitment to client success. We envision a future where technology seamlessly integrates with business to unlock new possibilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container max-w-7xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Meet Our Team</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The passionate individuals who turn complex problems into elegant solutions.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => {
              const memberImage = PlaceHolderImages.find(img => img.id === member.imageId);
              return (
                <Card key={member.id} className="text-center">
                  <CardContent className="pt-6">
                    {memberImage && (
                      <Avatar className="w-24 h-24 mx-auto mb-4">
                        <AvatarImage src={memberImage.imageUrl} alt={member.name} data-ai-hint={memberImage.imageHint} />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    )}
                    <h3 className="text-lg font-bold font-headline">{member.name}</h3>
                    <p className="text-sm text-accent font-semibold">{member.role}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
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
