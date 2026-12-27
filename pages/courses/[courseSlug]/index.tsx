import { useParams } from "@void/react";
import { courseSlugSchema } from "../../../features/courses/types";

export default function CourseDetail() {
  const { courseSlug } = useParams<"/courses/[courseSlug]">();
  if (!courseSlugSchema.safeParse(courseSlug).success) {
    return <main>指定されたコースが見つかりません。</main>;
  }
  return (
    <main>
      <h1>Hello</h1>
    </main>
  );
}
