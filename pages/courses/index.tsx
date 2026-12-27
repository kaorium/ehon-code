import { CourseList } from "../../features/courses/CourseList/CourseList";
import "./index.css";

export default function Courses() {
  return (
    <main className="courses-page">
      <div className="courses-page__inner">
        <header className="courses-page__header">
          <h1 className="courses-page__title">学習コース一覧</h1>

          <p className="courses-page__description">学びたいコースを選んで、学習をはじめましょう。</p>
        </header>

        <CourseList />
      </div>
    </main>
  );
}
