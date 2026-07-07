"use client";

import { useState } from "react";
import { Award, FileChartColumn, X } from "lucide-react";
import Badge from "@/components/ui/Badge";
import type { Topic } from "@/types/course";
import QuizPopup from "../quiz/QuizPopup";

interface TopicItemProps {
  topic: Topic;
}

export default function TopicItem({ topic }: TopicItemProps) {
  const [openPdf, setOpenPdf] = useState(false);
  const [openQuiz, setOpenQuiz] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({
    1: "Bahar", // Default initialization state from your image
  });

  const handleSaveAnswer = (questionId: number, optionId: string) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  return (
    <>
      {/* Topic row */}
      <li className="flex items-center justify-between gap-3 py-3">
        <span className="flex gap-1 items-center">
          <button
            type="button"
            aria-label="Open PDF"
            onClick={() => {
              if (topic.type === "pdf") {
                setOpenPdf(true)
              } else {
                setOpenQuiz(true)
              }
            }}
            className="hover:opacity-80"
          >
            <FileChartColumn className="h-3.5 w-3.5 text-icon-strong" />
          </button>

          <span className="text-sm text-text-secondary">
            {topic.title}
          </span>
        </span>

        {topic.badges ? (
          <span className="flex flex-wrap justify-end gap-2">
            {topic.badges.map((badge) => (
              <Badge key={badge.type} type={badge.type} label={badge.label} />
            ))}
          </span>
        ) : (
          topic.locked && (
            <Award
              aria-label="Locked"
              className="h-3.5 w-3.5 shrink-0 text-icon-strong"
            />
          )
        )}
      </li>

      {/* PDF Popup */}
      {openPdf && topic.type === "pdf" && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
          <div className="relative h-full w-full bg-black">
            {/* Close button */}
            <button
              onClick={() => setOpenPdf(false)}
              aria-label="Close PDF"
              className="absolute right-4 top-4 z-50 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            {/* PDF iframe */}
            <iframe
              src={'/pdf.pdf'}
              className="h-full w-full"
            />
          </div>
        </div>
      )}

      {openQuiz && topic.type === "quiz" && <QuizPopup 
                                                  isOpen={openQuiz} 
                                                  onClose={() => setOpenQuiz(false)} 
                                                  savedAnswers={quizAnswers}
                                                  onSaveAnswer={handleSaveAnswer} 
                                          />}
    </>
  );
}