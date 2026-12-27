import { z } from "zod";

export const courseSlugSchema = z.enum(["typescript"]);

export type CourseSlug = z.infer<typeof courseSlugSchema>;

export type Course = {
  slug: CourseSlug;
  title: string;
  description: string;
  image?: string;
  thumbnailColor?: string;
  lessons: Array<Lesson>;
};

export type Lesson = {
  number: number;
  title: string;
  slides: Array<Slide>;
};

export type Slide = {
  number: number;
  image?: string;
  imageType?: "illustration" | "screenshot";
  description: string;
};
