"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/lib/get-session";
import { prisma } from "@/lib/prisma";
import { ideaSchema } from "@/lib/validations";

export async function createIdea(formData: FormData) {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, message: "Unauthorized" };
  }

  try {
    const parsed = ideaSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description") || undefined,
      status: formData.get("status") || "active",
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid input",
      };
    }

    const idea = await prisma.idea.create({
      data: {
        ...parsed.data,
        userId: user.id,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/ideas");
    revalidatePath("/dashboard/analytics");

    return { success: true, data: idea };
  } catch {
    return { success: false, message: "Failed to create idea" };
  }
}
