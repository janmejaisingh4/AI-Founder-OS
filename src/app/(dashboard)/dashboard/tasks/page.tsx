import { TasksKanban } from "@/components/dashboard/tasks-kanban";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Task Manager",
};

export default async function TasksPage() {
  const session = await auth();
  const tasks = await prisma.task.findMany({
    where: { userId: session!.user!.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Task Manager</h1>
          <p className="text-muted-foreground">
            Kanban board with drag-and-drop. Updates via Server Actions.
          </p>
        </div>
        <a
          href="/api/export?type=tasks"
          className="text-sm text-primary hover:underline"
        >
          Export CSV
        </a>
      </div>
      <TasksKanban initialTasks={tasks} />
    </div>
  );
}
