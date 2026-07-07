"use client";

import { HelpCircle, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";

const DRAFT_STORAGE_KEY = "course:ask-question:draft";
const MAX_LENGTH = 500;

interface AskQuestionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (question: string) => void;
}

function readDraft(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.sessionStorage.getItem(DRAFT_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function saveDraft(value: string) {
  if (typeof window === "undefined") return;
  if (value) {
    window.sessionStorage.setItem(DRAFT_STORAGE_KEY, value);
  } else {
    window.sessionStorage.removeItem(DRAFT_STORAGE_KEY);
  }

}


export default function AskQuestionPopup({
  isOpen,
  onClose,
  onSubmit,
}: AskQuestionPopupProps) {
  const [question, setQuestion] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Restore the draft every time the popup is opened.
  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => setQuestion(readDraft()));
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  // Focus the textarea on open and let Escape close the popup.
  useEffect(() => {
    if (!isOpen) return;

    const focusFrame = requestAnimationFrame(() => textareaRef.current?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;
    setQuestion(value);
    saveDraft(value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;

    onSubmit?.(trimmed);
    saveDraft("");
    setQuestion("");
    onClose();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  const remaining = MAX_LENGTH - question.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ask-question-title"
        className="w-full max-w-md rounded-2xl bg-surface shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-light px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
              <HelpCircle aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="ask-question-title"
                className="text-lg font-bold text-text-primary"
              >
                Ask a Question
              </h2>
              <p className="text-xs text-text-muted">
                The instructor and other students can answer.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-surface-muted hover:text-text-primary"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          <label htmlFor="ask-question-textarea" className="sr-only">
            Your question
          </label>
          <textarea
            id="ask-question-textarea"
            ref={textareaRef}
            value={question}
            onChange={handleChange}
            maxLength={MAX_LENGTH}
            rows={5}
            placeholder="What are you stuck on? Be as specific as you can…"
            className="w-full resize-none rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-muted"
          />

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-text-muted">
              {remaining} characters left
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!question.trim()}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                Post Question
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}