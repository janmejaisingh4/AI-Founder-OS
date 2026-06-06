import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ideaSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const ideas = await prisma.idea.findMany({
      where: {
        userId: session.user.id,
        ...(status ? { status } : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: "insensitive" } },
                { description: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: "desc" },
    });

    return successResponse(ideas);
  } catch {
    return errorResponse("Failed to fetch ideas", 500);
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = ideaSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const idea = await prisma.idea.create({
      data: {
        ...parsed.data,
        userId: session.user.id,
      },
    });

    return successResponse(idea, 201);
  } catch {
    return errorResponse("Failed to create idea", 500);
  }
}
