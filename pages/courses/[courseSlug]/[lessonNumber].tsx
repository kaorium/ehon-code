import { useParams } from "@void/react";
import { courses } from "../../../features/courses/data/courses.data";
import type { Course, Lesson } from "../../../features/courses/types";
import { LessonSidebar } from "../../../features/lessons/LessonSidebar/LessonSidebar";
import { LessonViewer } from "../../../features/lessons/LessonViewer/LessonViewer";
import { CompletionDialog } from "../../../features/lessons/CompletionDialog/CompletionDialog";
import { useLessonNavigation } from "../../../features/lessons/useLessonNavigation";
import "./[lessonNumber].css";

export default function LessonPage() {
  const { courseSlug, lessonNumber } = useParams<"/courses/[courseSlug]/[lessonNumber]">();
  const course = courses.find((item) => item.slug === courseSlug);
  const lesson = course?.lessons.find((item) => String(item.number) === lessonNumber);
  if (!course || !lesson) {
    return <main>指定されたコースまたはレッスンが見つかりません。</main>;
  }
  return <LessonContent key={course.slug} course={course} lesson={lesson} />;
}

function LessonContent({ course, lesson }: { course: Course; lesson: Lesson }) {
  const nav = useLessonNavigation(course, lesson);
  return (
    <main className="lesson">
      <LessonSidebar
        course={course}
        lessonNumber={lesson.number}
        completed={nav.completed}
        disabled={nav.disabled}
        onOpen={nav.open}
        onToggle={nav.toggle}
      />
      <div className="lesson__content">
        {nav.error && <p role="alert">{nav.error}</p>}
        <LessonViewer
          lesson={lesson}
          value={nav.slide}
          label={nav.label}
          onPrevious={nav.onPrevious}
          onNext={nav.onNext}
        />
      </div>
      {nav.dialog && (
        <CompletionDialog pending={nav.pending} onClose={nav.close} onExit={nav.exit} />
      )}
    </main>
  );
}
