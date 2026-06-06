import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";

export const dynamic = "force-static";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">About AI Founder OS</h1>
        <div className="mt-6 space-y-4 text-muted-foreground">
          <p>
            AI Founder OS is a full-stack Next.js SaaS built to help startup
            founders manage the entire early-stage journey — from idea validation
            to product launch.
          </p>
          <p>
            This project demonstrates production patterns including App Router
            rendering strategies (SSG, SSR, ISR), Prisma ORM, NextAuth
            authentication, REST API routes, Server Actions, Zod validation,
            and AI-powered business planning.
          </p>
          <p>
            Designed with a Linear + Notion inspired interface, the platform
            supports dark mode, responsive layouts, loading states, and toast
            notifications for a polished founder experience.
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
