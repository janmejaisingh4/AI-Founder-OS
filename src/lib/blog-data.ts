import type { BlogPost, StartupResource } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "validate-your-startup-idea",
    title: "How to Validate Your Startup Idea in 7 Days",
    excerpt:
      "A practical framework for testing demand before you write a single line of code.",
    content: `Founders often fall in love with solutions before validating problems. Start by interviewing ten potential customers, mapping their pain points, and defining a minimum viable offer.

Use landing pages, waitlists, and concierge MVPs to measure intent. Track conversion rates, not vanity metrics. If people won't pre-order or commit time, pivot early.

Document assumptions, run weekly experiments, and kill ideas that don't show signal within two weeks.`,
    author: "AI Founder OS Team",
    publishedAt: "2026-05-12",
    tags: ["Validation", "MVP", "Customer Discovery"],
    readingTime: "6 min read",
  },
  {
    slug: "product-market-fit-signals",
    title: "5 Signals You're Approaching Product-Market Fit",
    excerpt:
      "Retention, organic growth, and customer pull are stronger indicators than fundraising hype.",
    content: `Product-market fit isn't a single moment—it's a pattern. Watch for improving retention cohorts, unsolicited referrals, and customers who expand usage without heavy sales effort.

Measure NPS alongside activation metrics. Founders who ship weekly and talk to users daily spot fit faster than teams optimizing dashboards in isolation.

When churn drops and support tickets shift from confusion to feature requests, you're on the right track.`,
    author: "AI Founder OS Team",
    publishedAt: "2026-04-28",
    tags: ["PMF", "Metrics", "Growth"],
    readingTime: "5 min read",
  },
  {
    slug: "founder-productivity-systems",
    title: "Building a Founder Productivity System That Scales",
    excerpt:
      "Structure your week around outcomes, not inbox volume.",
    content: `High-output founders protect deep work blocks, batch shallow tasks, and maintain a single source of truth for priorities. Use weekly OKRs tied to customer outcomes.

Automate reporting, delegate repeatable ops early, and review your roadmap every Friday. Tools matter less than rituals—daily standups with yourself, async updates, and ruthless scope control.

Your operating system should reduce decision fatigue so you can focus on distribution and product velocity.`,
    author: "AI Founder OS Team",
    publishedAt: "2026-03-15",
    tags: ["Productivity", "Operations", "Founder Life"],
    readingTime: "7 min read",
  },
  {
    slug: "go-to-market-for-bootstrappers",
    title: "Go-to-Market Playbook for Bootstrapped SaaS",
    excerpt:
      "Acquire your first 100 customers without burning runway on ads.",
    content: `Start with a narrow ICP and a painful workflow you can own end-to-end. Founder-led sales, community distribution, and integration partnerships outperform spray-and-pray marketing at seed stage.

Build in public, publish case studies, and instrument every funnel step. Price for value early—underpricing delays learning about willingness to pay.

Repeatable GTM means you can predict CAC, LTV, and payback period before scaling spend.`,
    author: "AI Founder OS Team",
    publishedAt: "2026-02-02",
    tags: ["GTM", "SaaS", "Sales"],
    readingTime: "8 min read",
  },
];

export const startupResources: StartupResource[] = [
  {
    id: "1",
    title: "Y Combinator Startup School",
    description: "Free curriculum on building and launching startups.",
    category: "Education",
    url: "https://www.startupschool.org",
  },
  {
    id: "2",
    title: "Lean Canvas",
    description: "One-page business model template for early-stage teams.",
    category: "Planning",
    url: "https://leanstack.com/lean-canvas",
  },
  {
    id: "3",
    title: "Indie Hackers",
    description: "Community and stories from bootstrapped founders.",
    category: "Community",
    url: "https://www.indiehackers.com",
  },
  {
    id: "4",
    title: "Stripe Atlas Guides",
    description: "Legal, tax, and incorporation resources for startups.",
    category: "Legal",
    url: "https://stripe.com/atlas/guides",
  },
  {
    id: "5",
    title: "OpenAI API Docs",
    description: "Integrate AI features into your product quickly.",
    category: "AI",
    url: "https://platform.openai.com/docs",
  },
  {
    id: "6",
    title: "Vercel Deployment Docs",
    description: "Deploy Next.js apps with preview environments.",
    category: "Infrastructure",
    url: "https://vercel.com/docs",
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
