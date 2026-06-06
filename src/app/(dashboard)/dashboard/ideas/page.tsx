import { IdeasManager } from "@/components/dashboard/ideas-manager";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Startup Ideas",
};

export default async function IdeasPage() {
  const session = await auth();
  const ideas = await prisma.idea.findMany({
    where: { userId: session!.user!.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Startup Ideas</h1>
          <p className="text-muted-foreground">
            Create ideas via Server Actions, manage via API routes.
          </p>
        </div>
        <a
          href="/api/export?type=ideas"
          className="text-sm text-primary hover:underline"
        >
          Export CSV
        </a>
      </div>
      <IdeasManager initialIdeas={ideas} />
    </div>
  );
}
