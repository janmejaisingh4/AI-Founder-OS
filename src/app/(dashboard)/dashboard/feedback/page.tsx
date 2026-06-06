import { FeedbackManager } from "@/components/dashboard/feedback-manager";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Customer Feedback",
};

export default async function FeedbackPage() {
  const session = await auth();
  const feedback = await prisma.feedback.findMany({
    where: { userId: session!.user!.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Customer Feedback</h1>
          <p className="text-muted-foreground">
            Delete via Server Action, create via API route.
          </p>
        </div>
        <a
          href="/api/export?type=feedback"
          className="text-sm text-primary hover:underline"
        >
          Export CSV
        </a>
      </div>
      <FeedbackManager initialFeedback={feedback} />
    </div>
  );
}
