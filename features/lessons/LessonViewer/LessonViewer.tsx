import type { Lesson } from "../../courses/types";
import { LessonSlide } from "./LessonSlide/LessonSlide";
import { SlideNavigation } from "./SlideNavigation/SlideNavigation";
import type { SlideNavigationProps } from "./SlideNavigation/SlideNavigation";
import "./LessonViewer.css";

type LessonViewerProps = Omit<SlideNavigationProps, "max"> & { lesson: Lesson };

export function LessonViewer({ lesson, ...navigation }: LessonViewerProps) {
  return (
    <div className="lesson-viewer">
      <LessonSlide title={lesson.title} slide={lesson.slides[navigation.value - 1]} />
      <SlideNavigation {...navigation} max={lesson.slides.length} />
    </div>
  );
}
