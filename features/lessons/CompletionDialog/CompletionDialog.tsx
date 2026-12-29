import { useEffect, useRef } from "react";
import "./CompletionDialog.css";

type Props = { pending: boolean; onClose: () => void; onExit: () => void };

export function CompletionDialog({ pending, onClose, onExit }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) {
      return;
    }
    dialog.autofocus = true;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="completion-dialog"
      aria-labelledby="completion-title"
      aria-describedby="completion-message"
      onCancel={(event) => {
        event.preventDefault();
        if (!pending) {
          event.currentTarget.close();
          onClose();
        }
      }}
    >
      <h2 id="completion-title">おめでとうございます！</h2>
      <p id="completion-message" className="completion-dialog__message">
        すべてのレッスンの学習が完了しました。
      </p>
      <button
        type="button"
        className="completion-dialog__button"
        disabled={pending}
        onClick={onExit}
      >
        コース一覧へ
      </button>
    </dialog>
  );
}
