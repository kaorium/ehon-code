import { useLayoutEffect, useState } from "react";
import { useRouter } from "@void/react";
import { routeUrl } from "void/routes";
import type { Course, Lesson } from "../courses/types";
import {
  getCourseProgress,
  getLearningProgress,
  savePosition,
  saveCompletion,
} from "../progress/storage";

const positionError = "学習位置を保存できませんでした。";

export function useLessonNavigation(course: Course, lesson: Lesson) {
  const router = useRouter();
  const [savedSlide, setSlide] = useState(1);
  const slide = savedSlide <= lesson.slides.length ? savedSlide : 1;
  const [completed, setCompleted] = useState<Array<number>>([]);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [error, setError] = useState("");
  const index = course.lessons.indexOf(lesson);
  const previous = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  const remaining = course.lessons.find(
    (item) => item !== lesson && !completed.includes(item.number),
  );
  const last = slide === lesson.slides.length;
  const isCompleted = completed.includes(lesson.number);
  const finishes = !remaining && !isCompleted;
  const nextLesson = next ?? remaining;

  function getNextLabel() {
    if (dialog) {
      return "学習完了";
    }
    if (!last) {
      return "次へ";
    }
    if (finishes) {
      return "学習完了";
    }
    return nextLesson ? `レッスン${nextLesson.number}へ` : "復習を終える";
  }

  useLayoutEffect(() => {
    setPending(false);
    setDialog(false);
    setError("");
    function restore() {
      try {
        const { lastVisited, completedLessons } = getCourseProgress(course, getLearningProgress());
        setCompleted(completedLessons);
        const slideNumber =
          lastVisited.lessonNumber === lesson.number ? lastVisited.slideNumber : 1;
        setSlide(slideNumber);
        savePosition(course, { lessonNumber: lesson.number, slideNumber });
      } catch {
        setError(positionError);
      }
      setReady(true);
    }
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) {
        restore();
      }
    }
    setSlide(1);
    restore();
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [course, lesson]);

  function mark(lessonNumber: number, value: boolean) {
    try {
      setCompleted(saveCompletion(course, lessonNumber, value).completedLessons);
      setError("");
      return true;
    } catch {
      setError("学習状態を保存できませんでした。");
      return false;
    }
  }

  function moveSlide(slideNumber: number) {
    setSlide(slideNumber);
    try {
      savePosition(course, { lessonNumber: lesson.number, slideNumber });
      setError("");
    } catch {
      setError(positionError);
    }
  }

  async function visit(target?: Lesson, slideNumber = 1) {
    if (pending) {
      return;
    }
    if (target === lesson) {
      moveSlide(slideNumber);
      return;
    }
    const url = target
      ? routeUrl("/courses/[courseSlug]/[lessonNumber]", {
          params: { courseSlug: course.slug, lessonNumber: target.number },
        })
      : "/courses";
    if (target) {
      try {
        savePosition(course, { lessonNumber: target.number, slideNumber });
      } catch {
        setError(positionError);
        return;
      }
    }
    setPending(true);
    setError("");
    try {
      await router.visit(url);
      // Voidでは中断されたGETもresolveされる。
      if (window.location.pathname === url) {
        return;
      }
    } catch {
      // 中断と失敗のどちらでも閲覧位置だけを戻す。
    }
    setDialog(false);
    setPending(false);
    setError("ページを移動できませんでした。");
    if (target) {
      try {
        savePosition(course, { lessonNumber: lesson.number, slideNumber: slide });
      } catch {
        setError("ページを移動できませんでした。" + positionError);
      }
    }
  }

  function forward() {
    if (!last) {
      return moveSlide(slide + 1);
    }
    if (!isCompleted && !mark(lesson.number, true)) {
      return;
    }
    if (finishes) {
      setDialog(true);
    } else {
      void visit(nextLesson);
    }
  }

  const disabled = !ready || pending || dialog;
  return {
    completed,
    disabled,
    error,
    dialog,
    pending,
    slide,
    label: getNextLabel(),
    close: () => setDialog(false),
    exit: () => void visit(),
    open: (item: Lesson) => void visit(item),
    toggle: (number: number) => {
      mark(number, !completed.includes(number));
    },
    onPrevious:
      disabled || (!previous && slide === 1)
        ? undefined
        : () => (slide > 1 ? moveSlide(slide - 1) : void visit(previous, previous.slides.length)),
    onNext: disabled ? undefined : forward,
  };
}
