import Link from "next/link";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { blogPosts, startupResources } from "@/lib/blog-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const revalidate = 60;

export const metadata = {
  title: "Blog",
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="mx-auto max-w-7xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold">Startup Articles</h1>
          <p className="mt-2 text-muted-foreground">
            Insights for founders — revalidated every 60 seconds (ISR).
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <Card key={post.slug}>
              <CardHeader>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="text-xl">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {post.publishedAt} · {post.readingTime}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold">Startup Resources</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Curated tools and guides — also ISR revalidated every 60 seconds.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {startupResources.map((resource) => (
              <Card key={resource.id}>
                <CardContent className="pt-6">
                  <Badge variant="outline" className="mb-2">
                    {resource.category}
                  </Badge>
                  <h3 className="font-medium">{resource.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {resource.description}
                  </p>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm text-primary hover:underline"
                  >
                    Visit resource →
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
