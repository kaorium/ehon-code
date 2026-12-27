import type { Course } from "../courses/types";
import { learningProgressSchema } from "./types";
import type { LearningProgress, Position } from "./types";

const STORAGE_KEY = "ehon-code:progress";

// LocalStorageから全コースの学習状況を取得する
export function getLearningProgress(): LearningProgress {
  const empty: LearningProgress = { version: 1, courses: {} };
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return empty;
  }
  try {
    return learningProgressSchema.safeParse(JSON.parse(stored)).data ?? empty;
  } catch {
    return empty;
  }
}

// 特定のコースの学習状況を取得・補正し、started・complete を算出する
// この関数内ではLocalStorageの読み書きは行わない
export function getCourseProgress(course: Course, progress?: LearningProgress) {
  const saved = progress?.courses[course.slug];
  const position = saved?.lastVisited;
  const lesson = course.lessons.find((item) => item.number === position?.lessonNumber);
  const completedLessons = course.lessons
    .filter((item) => saved?.completedLessons.includes(item.number))
    .map((item) => item.number);

  return {
    lastVisited: {
      lessonNumber: lesson?.number ?? course.lessons[0].number,
      slideNumber:
        lesson && position ? Math.max(1, Math.min(position.slideNumber, lesson.slides.length)) : 1,
    },
    completedLessons,
    started: !!saved,
    complete: completedLessons.length === course.lessons.length,
  };
}

// 特定のコースの学習状況を更新・保存する
function updateCourse(
  course: Course,
  change: { lastVisited: Position } | { lessonNumber: number; completed: boolean },
) {
  const progress = getLearningProgress();
  const { lastVisited, completedLessons } = getCourseProgress(course, progress);
  const record = { lastVisited, completedLessons };
  if ("lastVisited" in change) {
    record.lastVisited = change.lastVisited;
  } else if (change.completed) {
    if (!completedLessons.includes(change.lessonNumber)) {
      record.completedLessons.push(change.lessonNumber);
    }
  } else {
    record.completedLessons = completedLessons.filter((number) => number !== change.lessonNumber);
  }
  progress.courses[course.slug] = record;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  return record;
}

// 学習位置を保存する
export function savePosition(course: Course, lastVisited: Position) {
  return updateCourse(course, { lastVisited });
}

// 学習済み・未学習の状態を保存する
export function saveCompletion(course: Course, lessonNumber: number, completed: boolean) {
  return updateCourse(course, { lessonNumber, completed });
}
