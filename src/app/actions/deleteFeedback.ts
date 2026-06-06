"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/lib/get-session";
import { prisma } from "@/lib/prisma";

export async function deleteFeedback(feedbackId: string) {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, message: "Unauthorized" };
  }

  try {
    const existing = await prisma.feedback.findFirst({
      where: { id: feedbackId, userId: user.id },
    });

    if (!existing) {
      return { success: false, message: "Feedback not found" };
    }

    await prisma.feedback.delete({ where: { id: feedbackId } });

    revalidatePath("/dashboard/feedback");
    revalidatePath("/dashboard/analytics");

    return { success: true, data: { id: feedbackId } };
  } catch {
    return { success: false, message: "Failed to delete feedback" };
  }
}
