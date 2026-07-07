"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";

interface CommentFormProps {
  onSubmit?: (message: string) => void;
}

export default function CommentForm({ onSubmit }: CommentFormProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    onSubmit?.(trimmed);
    setMessage("");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2">
      <label htmlFor="comment" className="sr-only">
        Write a comment
      </label>
      <textarea
        id="comment"
        name="comment"
        rows={4}
        placeholder="Write a comment"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        className="w-full resize-none rounded-lg shadow-[var(--color-shadow-soft)] bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-muted"
      />
      <button
        type="submit"
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-text-on-primary transition-colors hover:bg-primary-hover"
      >
        Submit Review
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  );
}
