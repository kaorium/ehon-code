import { CourseCard } from "../CourseCard/CourseCard";
import { courses } from "../data/courses.data";
import { useLearningProgress } from "../../progress/useLearningProgress";
import "./CourseList.css";

export function CourseList({ limit }: { limit?: number }) {
  const progress = useLearningProgress();

  return (
    <div className="course-list">
      {courses.slice(0, limit).map((course) => (
        <CourseCard key={course.slug} course={course} progress={progress} />
      ))}
    </div>
  );
}
