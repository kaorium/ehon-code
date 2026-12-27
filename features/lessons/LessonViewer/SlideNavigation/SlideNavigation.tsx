import { ChevronLeft, ChevronRight } from "lucide-react";
import "./SlideNavigation.css";

export type SlideNavigationProps = {
  label: string;
  value: number;
  max: number;
  onPrevious?: () => void;
  onNext?: () => void;
};

export function SlideNavigation({ label, value, max, onPrevious, onNext }: SlideNavigationProps) {
  return (
    <nav className="slide-navigation" aria-label="スライドの移動">
      <button
        type="button"
        className="slide-navigation__button slide-navigation__button--before"
        onClick={onPrevious}
        disabled={!onPrevious}
      >
        <ChevronLeft size={20} aria-hidden="true" />
        前へ
      </button>
      <span className="slide-navigation__count" role="status">
        {value} / {max}
      </span>
      <button
        type="button"
        className="slide-navigation__button slide-navigation__button--next"
        onClick={onNext}
        disabled={!onNext}
      >
        {label}
        {label === "次へ" && <ChevronRight size={20} aria-hidden="true" />}
      </button>
    </nav>
  );
}
