import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export const metadata = {
  title: 'Blog | Brainalgoit',
  description: 'Insights, trends, and thought leadership from the Brainalgoit team on software, digital marketing, and more.',
};

export default function BlogPage() {
  return (
    <div className="bg-background flex-grow">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl text-center">
          <p className="text-base font-semibold text-accent">Our Insights</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl font-headline">
            From Our Team to Yours
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
            Explore our latest articles on technology, design, and business strategy. We share what we're learning to help you stay ahead.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="pb-16 md:pb-24">
        <div className="container max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => {
              const postImage = PlaceHolderImages.find(img => img.id === post.imageId);
              const authorImage = PlaceHolderImages.find(img => img.id === post.authorImageId);
              return (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="flex">
                  <Card className="group flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="aspect-video overflow-hidden">
                      {postImage && (
                        <Image
                          src={postImage.imageUrl}
                          alt={postImage.description}
                          width={600}
                          height={400}
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          data-ai-hint={postImage.imageHint}
                        />
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle className="group-hover:text-primary transition-colors">{post.title}</CardTitle>
                      <CardDescription>{post.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="mt-auto">
                      <div className="flex items-center gap-3">
                        {authorImage && (
                          <Avatar className="h-9 w-9">
                            <AvatarImage src={authorImage.imageUrl} alt={post.author} data-ai-hint={authorImage.imageHint} />
                            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                        <div>
                          <p className="text-sm font-medium">{post.author}</p>
                          <p className="text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
