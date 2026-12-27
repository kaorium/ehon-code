import Markdown from "react-markdown";
import type { Components } from "react-markdown";
import type { Slide } from "../../../courses/types";
import "./LessonSlide.css";

const markdownComponents: Components = {
  a: ({ node: _node, ...props }) => <a {...props} className="lesson-slide__link" />,
};

type LessonSlideProps = {
  title: string;
  slide: Slide;
};

export function LessonSlide({ title, slide }: LessonSlideProps) {
  return (
    <section className="lesson-slide">
      <h1 className="lesson-slide__title">{title}</h1>

      <div className="lesson-slide__description" aria-live="polite">
        <Markdown components={markdownComponents}>{slide.description}</Markdown>
      </div>

      {slide.image && <img className="lesson-slide__image" src={slide.image} alt="" />}
    </section>
  );
}
