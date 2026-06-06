import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { toCsv } from "@/utils/csv";
import { errorResponse } from "@/lib/api-response";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") || "ideas";

    let csv = "";
    let filename = "export.csv";

    if (type === "ideas") {
      const ideas = await prisma.idea.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
      });
      csv = toCsv(ideas, [
        { key: "title", header: "Title" },
        { key: "description", header: "Description" },
        { key: "status", header: "Status" },
        { key: "createdAt", header: "Created At" },
      ]);
      filename = "ideas-export.csv";
    } else if (type === "tasks") {
      const tasks = await prisma.task.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
      });
      csv = toCsv(tasks, [
        { key: "title", header: "Title" },
        { key: "status", header: "Status" },
        { key: "priority", header: "Priority" },
        { key: "completed", header: "Completed" },
        { key: "dueDate", header: "Due Date" },
      ]);
      filename = "tasks-export.csv";
    } else if (type === "feedback") {
      const feedback = await prisma.feedback.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
      });
      csv = toCsv(feedback, [
        { key: "customerName", header: "Customer" },
        { key: "feedbackText", header: "Feedback" },
        { key: "rating", header: "Rating" },
        { key: "createdAt", header: "Created At" },
      ]);
      filename = "feedback-export.csv";
    } else {
      return errorResponse("Invalid export type", 400);
    }

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch {
    return errorResponse("Failed to export data", 500);
  }
}
