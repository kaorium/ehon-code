import "./CourseProgress.css";

type CourseProgressProps = {
  value: number;
  max: number;
  title: string;
};

export function CourseProgress({ value, max, title }: CourseProgressProps) {
  return (
    <div className="course-progress">
      <progress
        className="course-progress__bar"
        value={value}
        max={max}
        aria-label={`${title}の学習進捗`}
      />
      <span className="course-progress__text">
        {value} / {max}
      </span>
    </div>
  );
}
