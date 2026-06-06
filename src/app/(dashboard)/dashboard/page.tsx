import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  ListTodo,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { AiPlanGenerator } from "@/components/dashboard/ai-plan-generator";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user!.id;

  const [ideasCount, tasksCount, completedTasks, feedbackCount, recentIdeas, recentTasks] =
    await Promise.all([
      prisma.idea.count({ where: { userId } }),
      prisma.task.count({ where: { userId } }),
      prisma.task.count({
        where: { userId, OR: [{ completed: true }, { status: "done" }] },
      }),
      prisma.feedback.count({ where: { userId } }),
      prisma.idea.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
      prisma.task.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-muted-foreground">
          Your founder command center — server-rendered on every request (SSR).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Ideas" value={ideasCount} icon={Lightbulb} />
        <StatCard title="Total Tasks" value={tasksCount} icon={ListTodo} />
        <StatCard
          title="Completed Tasks"
          value={completedTasks}
          icon={CheckCircle2}
        />
        <StatCard title="Feedback" value={feedbackCount} icon={MessageSquare} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Ideas</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/ideas">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentIdeas.length === 0 ? (
              <p className="text-sm text-muted-foreground">No ideas yet.</p>
            ) : (
              recentIdeas.map((idea) => (
                <div
                  key={idea.id}
                  className="rounded-lg border border-border p-3"
                >
                  <p className="font-medium">{idea.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(idea.createdAt)}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Tasks</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/tasks">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">No tasks yet.</p>
            ) : (
              recentTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <p className="font-medium">{task.title}</p>
                  <span className="text-xs capitalize text-muted-foreground">
                    {task.status.replace("_", " ")}
                  </span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <AiPlanGenerator />
    </div>
  );
}
