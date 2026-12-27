import { z } from "zod";
import { courseSlugSchema } from "../courses/types";

const positionSchema = z.object({
  lessonNumber: z.int(),
  slideNumber: z.int(),
});

export const courseProgressSchema = z.object({
  lastVisited: positionSchema,
  completedLessons: z.array(z.int()),
});

export const learningProgressSchema = z.object({
  version: z.literal(1),
  courses: z.partialRecord(courseSlugSchema, courseProgressSchema),
});

export type Position = z.infer<typeof positionSchema>;
export type CourseProgress = z.infer<typeof courseProgressSchema>;
export type LearningProgress = z.infer<typeof learningProgressSchema>;
