import { notFound } from 'next/navigation';
import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Brainalgoit Blog`,
    description: post.description,
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find(img => img.id === post.imageId);
  const authorImage = PlaceHolderImages.find(img => img.id === post.authorImageId);

  return (
    <div className="bg-background">
      <div className="container max-w-4xl py-16 md:py-24">
        <article className="space-y-8">
          <header className="space-y-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">{post.title}</h1>
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                {authorImage && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={authorImage.imageUrl} alt={post.author} data-ai-hint={authorImage.imageHint} />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <span className="text-sm font-medium">{post.author}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </header>

          {postImage && (
            <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
              <Image
                src={postImage.imageUrl}
                alt={postImage.description}
                fill
                className="object-cover"
                data-ai-hint={postImage.imageHint}
                priority
              />
            </div>
          )}

          <div className="prose prose-lg max-w-none text-foreground/90 prose-headings:font-headline prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:font-semibold">
            <p>{post.content}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
