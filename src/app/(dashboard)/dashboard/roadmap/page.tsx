import { RoadmapManager } from "@/components/dashboard/roadmap-manager";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Launch Roadmap",
};

export default async function RoadmapPage() {
  const session = await auth();
  const items = await prisma.roadmapItem.findMany({
    where: { userId: session!.user!.id },
    orderBy: { targetDate: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Launch Roadmap</h1>
        <p className="text-muted-foreground">
          Plan milestones from MVP to product-market fit.
        </p>
      </div>
      <RoadmapManager initialItems={items} />
    </div>
  );
}
