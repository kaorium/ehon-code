import { CourseCard } from "../CourseCard/CourseCard";
import { courses } from "../data/courses.data";
import { useLearningProgress } from "../../progress/useLearningProgress";
import "./CourseList.css";

export function CourseList() {
  const progress = useLearningProgress();

  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard key={course.slug} course={course} progress={progress} />
      ))}
    </div>
  );
}
