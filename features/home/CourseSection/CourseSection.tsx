import { Link } from "@void/react";
import { ChevronRight } from "lucide-react";
import { CourseList } from "../../courses/CourseList/CourseList";
import "./CourseSection.css";

export function CourseSection() {
  return (
    <section className="course-section" aria-labelledby="course-section-title">
      <div className="course-section__inner">
        <div className="course-section__header">
          <div className="course-section__intro">
            <h2 id="course-section-title" className="course-section__title">
              学べるコース
            </h2>
            <p className="course-section__description">
              はじめてでも安心。
              <br className="course-section__mobile-break" />
              コースごとに技術を学べます。
            </p>
          </div>

          <Link href="/courses" className="course-section__link">
            すべてのコースを見る
            <ChevronRight className="course-section__link-icon" size={20} aria-hidden="true" />
          </Link>
        </div>

        <CourseList limit={3} />
      </div>
    </section>
  );
}
