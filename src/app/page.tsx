import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Lightbulb,
  ListTodo,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const dynamic = "force-static";

const features = [
  {
    icon: Lightbulb,
    title: "Startup Ideas",
    description: "Capture, search, and archive ideas in one pipeline.",
  },
  {
    icon: ListTodo,
    title: "Task Kanban",
    description: "Drag-and-drop boards from todo to done.",
  },
  {
    icon: MessageSquare,
    title: "Customer Feedback",
    description: "Collect ratings and insights from real users.",
  },
  {
    icon: Sparkles,
    title: "AI Business Plans",
    description: "Generate GTM strategy and validation scores instantly.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Track productivity and historical trends.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              Built for founders, by founders
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Your startup operating system, powered by AI
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              AI Founder OS unifies ideas, execution, customer feedback, and
              launch planning in a modern dashboard inspired by Linear and Notion.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Start free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/pricing">View pricing</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-y border-border/60 bg-muted/30 py-20">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6 lg:px-8">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/60 bg-background/80">
                <CardContent className="pt-6">
                  <feature.icon className="mb-4 h-8 w-8 text-primary" />
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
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
