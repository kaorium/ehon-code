import "./CourseProgress.css";

type CourseProgressProps = {
  value: number;
  max: number;
  title: string;
};

export function CourseProgress({ value, max, title }: CourseProgressProps) {
  return (
    <div className="course-progress">
      <div
        role="progressbar"
        className="course-progress__bar"
        aria-valuenow={value}
        aria-valuemax={max}
        aria-label={`${title}の学習進捗`}
      >
        <div
          className="course-progress__fill"
          style={{ width: max > 0 ? `${(value / max) * 100}%` : 0 }}
        />
      </div>
      <span className="course-progress__text">
        {value} / {max}
      </span>
    </div>
  );
}
