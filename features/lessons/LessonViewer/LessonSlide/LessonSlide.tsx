import { Children, Fragment } from "react";
import type { ReactNode } from "react";
import Markdown from "react-markdown";
import type { Components } from "react-markdown";
import type { Slide } from "../../../courses/types";
import "./LessonSlide.css";

function renderSoftBreaks(child: ReactNode) {
  if (typeof child !== "string" || !child.includes("\n")) {
    return child;
  }

  return child.split("\n").map((line, index) => (
    <Fragment key={index}>
      {index > 0 && <br className="lesson-slide__soft-break" />}
      {line}
    </Fragment>
  ));
}

const markdownComponents: Components = {
  p: ({ children }) => <p>{Children.map(children, renderSoftBreaks)}</p>,
  a: ({ node: _node, ...props }) => <a {...props} className="lesson-slide__link" />,
};

type LessonSlideProps = {
  slide: Slide;
};

export function LessonSlide({ slide }: LessonSlideProps) {
  return (
    <section className="lesson-slide">
      <div className="lesson-slide__text">
        <h2 className="lesson-slide__title">{slide.heading}</h2>

        <div className="lesson-slide__description" aria-live="polite">
          <Markdown components={markdownComponents}>{slide.description}</Markdown>
        </div>
      </div>

      {slide.image && <img className="lesson-slide__image" src={slide.image} alt="" />}
    </section>
  );
}
