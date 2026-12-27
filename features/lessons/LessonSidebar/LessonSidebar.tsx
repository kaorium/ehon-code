import { Check } from "lucide-react";
import { routeUrl } from "void/routes";
import { CourseProgress } from "../../courses/CourseProgress/CourseProgress";
import type { Course, Lesson } from "../../courses/types";
import "./LessonSidebar.css";

type LessonSidebarProps = {
  course: Course;
  lessonNumber: number;
  completed: Array<number>;
  disabled: boolean;
  onOpen: (lesson: Lesson) => void;
  onToggle: (number: number) => void;
};

export function LessonSidebar({
  course,
  lessonNumber,
  completed,
  disabled,
  onOpen,
  onToggle,
}: LessonSidebarProps) {
  return (
    <aside className="lesson-sidebar">
      <div className="lesson-sidebar__header">
        <h2 className="lesson-sidebar__course-title">{course.title}</h2>
        <CourseProgress value={completed.length} max={course.lessons.length} title={course.title} />
      </div>

      <nav aria-label="学習ステップ">
        <h3 className="lesson-sidebar__heading">学習ステップ</h3>
        <ul className="lesson-sidebar__list">
          {course.lessons.map((lesson) => {
            const done = completed.includes(lesson.number);
            const current = lesson.number === lessonNumber;
            const statusClass = done
              ? " lesson-sidebar__status-button--completed"
              : current
                ? " lesson-sidebar__status-button--current"
                : "";
            return (
              <li
                key={lesson.number}
                className={
                  current
                    ? "lesson-sidebar__item lesson-sidebar__item--current"
                    : "lesson-sidebar__item"
                }
              >
                <button
                  type="button"
                  className={`lesson-sidebar__status-button${statusClass}`}
                  disabled={disabled}
                  aria-pressed={done}
                  aria-label={`${lesson.title}（${done ? "学習済み、未学習に戻す" : "未学習、学習済みにする"}）`}
                  onClick={() => onToggle(lesson.number)}
                >
                  {done ? <Check size={21} strokeWidth={2.5} aria-hidden="true" /> : lesson.number}
                </button>
                <a
                  className="lesson-sidebar__link"
                  aria-current={current ? "step" : undefined}
                  aria-disabled={disabled}
                  href={
                    disabled
                      ? undefined
                      : routeUrl("/courses/[courseSlug]/[lessonNumber]", {
                          params: { courseSlug: course.slug, lessonNumber: lesson.number },
                        })
                  }
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                      return;
                    }
                    event.preventDefault();
                    if (!disabled) {
                      onOpen(lesson);
                    }
                  }}
                >
                  {lesson.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
