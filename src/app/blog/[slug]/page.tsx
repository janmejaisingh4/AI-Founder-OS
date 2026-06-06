import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { blogPosts, getBlogPost } from "@/lib/blog-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const revalidate = 60;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <h1 className="text-4xl font-bold">{post.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          By {post.author} · {post.publishedAt} · {post.readingTime}
        </p>
        <article className="prose prose-neutral dark:prose-invert mt-8 max-w-none">
          {post.content.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mb-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </article>
        <Button variant="outline" className="mt-8" asChild>
          <Link href="/blog">← Back to blog</Link>
        </Button>
      </main>
      <PublicFooter />
    </div>
  );
}
