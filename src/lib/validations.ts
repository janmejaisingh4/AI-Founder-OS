import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const ideaSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().max(2000).optional(),
  status: z.enum(["active", "archived"]).optional(),
});

export const taskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  completed: z.boolean().optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["todo", "in_progress", "done"]).optional(),
  dueDate: z.string().optional().nullable(),
});

export const feedbackSchema = z.object({
  customerName: z.string().min(1, "Customer name is required").max(100),
  feedbackText: z.string().min(1, "Feedback is required").max(2000),
  rating: z.number().int().min(1).max(5),
});

export const roadmapSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  stage: z.string().min(1, "Stage is required").max(100),
  targetDate: z.string().optional().nullable(),
});

export const businessPlanSchema = z.object({
  idea: z.string().min(10, "Describe your startup idea in more detail"),
});

export const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type IdeaInput = z.infer<typeof ideaSchema>;
export type TaskInput = z.infer<typeof taskSchema>;
export type FeedbackInput = z.infer<typeof feedbackSchema>;
export type RoadmapInput = z.infer<typeof roadmapSchema>;
