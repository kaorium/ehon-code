import { getCourseProgress, savePosition } from "../../progress/storage";
import type { LearningProgress } from "../../progress/types";
import { Link } from "@void/react";
import { ChevronRight } from "lucide-react";
import { routeUrl } from "void/routes";
import type { Course } from "../types";
import { CourseProgress } from "../CourseProgress/CourseProgress";
import "./CourseCard.css";

type CourseCardProps = {
  course: Course;
  progress?: LearningProgress;
};

export function CourseCard({ course, progress }: CourseCardProps) {
  const { lastVisited, completedLessons, started, complete } = getCourseProgress(course, progress);
  const label = complete ? "復習する" : started ? "学習を再開する" : "学習を始める";

  function startReview() {
    try {
      savePosition(course, { lessonNumber: lastVisited.lessonNumber, slideNumber: 1 });
    } catch {
      // 保存できない場合もレッスンへの遷移は続ける。
    }
  }

  return (
    <article className="course-card">
      <div
        className="course-card__image"
        style={{ backgroundColor: course.thumbnailColor || "" }}
        aria-hidden="true"
      >
        {course.image && (
          <img src={course.image} alt="" loading="lazy" className="course-card__thumbnail" />
        )}
      </div>

      <div className="course-card__content">
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__description">{course.description}</p>
        <CourseProgress
          value={completedLessons.length}
          max={course.lessons.length}
          title={course.title}
        />
        <Link
          onClick={complete ? startReview : undefined}
          href={routeUrl("/courses/[courseSlug]/[lessonNumber]", {
            params: { courseSlug: course.slug, lessonNumber: lastVisited.lessonNumber },
          })}
          className="course-card__button"
          aria-label={`${course.title}の${label}`}
        >
          {label}
          <ChevronRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
