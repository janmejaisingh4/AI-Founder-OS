import type { DefaultSession } from "next-auth";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  tags: string[];
  readingTime: string;
}

export interface StartupResource {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
}

export interface BusinessPlan {
  problem: string;
  solution: string;
  targetMarket: string;
  revenueModel: string;
  gtmStrategy: string;
}

export interface AnalyticsData {
  totalIdeas: number;
  totalTasks: number;
  completedTasks: number;
  feedbackCount: number;
  tasksCompletedByMonth: { month: string; count: number }[];
  ideasCreatedByMonth: { month: string; count: number }[];
  feedbackTrend: { month: string; count: number; avgRating: number }[];
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
  }
}

