import { useEffect, useState } from "react";
import { getLearningProgress } from "./storage";
import type { LearningProgress } from "./types";

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>();

  useEffect(() => {
    function refresh() {
      try {
        setProgress(getLearningProgress());
      } catch {
        setProgress(undefined);
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  return progress;
}
