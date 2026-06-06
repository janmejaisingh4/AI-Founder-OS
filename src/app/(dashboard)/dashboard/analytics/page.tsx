import { AnalyticsCharts } from "@/components/dashboard/analytics-charts";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Lightbulb,
  ListTodo,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { auth } from "@/lib/auth";
import {
  calculateFounderProductivityScore,
  getAnalyticsData,
} from "@/utils/analytics";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Analytics",
};

export default async function AnalyticsPage() {
  const session = await auth();
  const data = await getAnalyticsData(session!.user!.id);
  const productivityScore = calculateFounderProductivityScore(data);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">
          Historical trends — fresh data on every request (SSR).
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Ideas" value={data.totalIdeas} icon={Lightbulb} />
        <StatCard title="Total Tasks" value={data.totalTasks} icon={ListTodo} />
        <StatCard
          title="Completed Tasks"
          value={data.completedTasks}
          icon={CheckCircle2}
        />
        <StatCard
          title="Feedback Count"
          value={data.feedbackCount}
          icon={MessageSquare}
        />
      </div>

      <AnalyticsCharts data={data} productivityScore={productivityScore} />
    </div>
  );
}
