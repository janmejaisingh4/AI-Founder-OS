import { format, subMonths, startOfMonth } from "date-fns";
import type { AnalyticsData } from "@/types";
import { prisma } from "@/lib/prisma";

function getMonthBuckets(months = 6) {
  const buckets: string[] = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    buckets.push(format(startOfMonth(subMonths(now, i)), "MMM yyyy"));
  }

  return buckets;
}

export async function getAnalyticsData(userId: string): Promise<AnalyticsData> {
  const [ideas, tasks, feedback] = await Promise.all([
    prisma.idea.findMany({
      where: { userId },
      select: { createdAt: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.task.findMany({
      where: { userId },
      select: { createdAt: true, completed: true, status: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.feedback.findMany({
      where: { userId },
      select: { createdAt: true, rating: true },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  const months = getMonthBuckets();

  const tasksCompletedByMonth = months.map((month) => ({
    month,
    count: tasks.filter(
      (task) =>
        task.completed &&
        format(startOfMonth(task.createdAt), "MMM yyyy") === month
    ).length,
  }));

  const ideasCreatedByMonth = months.map((month) => ({
    month,
    count: ideas.filter(
      (idea) => format(startOfMonth(idea.createdAt), "MMM yyyy") === month
    ).length,
  }));

  const feedbackTrend = months.map((month) => {
    const monthFeedback = feedback.filter(
      (item) => format(startOfMonth(item.createdAt), "MMM yyyy") === month
    );

    const avgRating =
      monthFeedback.length > 0
        ? monthFeedback.reduce((sum, item) => sum + item.rating, 0) /
          monthFeedback.length
        : 0;

    return {
      month,
      count: monthFeedback.length,
      avgRating: Math.round(avgRating * 10) / 10,
    };
  });

  return {
    totalIdeas: ideas.length,
    totalTasks: tasks.length,
    completedTasks: tasks.filter((task) => task.completed || task.status === "done").length,
    feedbackCount: feedback.length,
    tasksCompletedByMonth,
    ideasCreatedByMonth,
    feedbackTrend,
  };
}

export function calculateFounderProductivityScore(data: AnalyticsData) {
  const completionRate =
    data.totalTasks > 0 ? data.completedTasks / data.totalTasks : 0;
  const ideaVelocity = Math.min(data.totalIdeas / 10, 1);
  const feedbackEngagement = Math.min(data.feedbackCount / 20, 1);

  return Math.round(
    (completionRate * 0.5 + ideaVelocity * 0.25 + feedbackEngagement * 0.25) *
      100
  );
}
