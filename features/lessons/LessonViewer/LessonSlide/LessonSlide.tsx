import Markdown from "react-markdown";
import type { Slide } from "../../../courses/types";
import "./LessonSlide.css";

type LessonSlideProps = {
  title: string;
  slide: Slide;
};

export function LessonSlide({ title, slide }: LessonSlideProps) {
  return (
    <section className="lesson-slide">
      <h1 className="lesson-slide__title">{title}</h1>

      <div className="lesson-slide__description" aria-live="polite">
        <Markdown>{slide.description}</Markdown>
      </div>

      {slide.image && (
        <img
          className={`lesson-slide__image lesson-slide__image--${slide.imageType ?? "illustration"}`}
          src={slide.image}
          alt=""
        />
      )}
    </section>
  );
}
