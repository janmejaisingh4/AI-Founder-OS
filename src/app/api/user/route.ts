import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

export async function PATCH(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = profileSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const existing = await prisma.user.findFirst({
      where: {
        email: parsed.data.email,
        NOT: { id: session.user.id },
      },
    });

    if (existing) {
      return errorResponse("Email already in use", 409);
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: parsed.data,
      select: { id: true, name: true, email: true },
    });

    return successResponse(user);
  } catch {
    return errorResponse("Failed to update profile", 500);
  }
}
