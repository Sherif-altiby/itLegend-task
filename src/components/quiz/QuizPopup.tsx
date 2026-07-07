"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, CheckSquare, Square, X, AlarmClockCheck } from "lucide-react";
import { QUESTIONS } from "@/data/quiz-data";

export interface Question {
  id: number;
  questionText: string;
  options: { id: string; label: string }[];
}

interface QuizPopupProps {
  isOpen: boolean;
  onClose: () => void;
  savedAnswers: Record<number, string>;
  onSaveAnswer: (questionId: number, optionId: string) => void;
}

export default function QuizPopup({ isOpen, onClose, savedAnswers, onSaveAnswer }: QuizPopupProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [timeLeft, setTimeLeft] = useState<number>(572); // 09:32 

  // Timer countdown logic
  useEffect(() => {
    if (!isOpen || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isOpen]);

  if (!isOpen) return null;

  const currentQuestion = QUESTIONS.find((q) => q.id === currentStep) || QUESTIONS[0];
  const selectedOption = savedAnswers[currentQuestion.id] || "";

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")} : ${secs.toString().padStart(2, "0")}`;
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black/50 p-4 fixed inset-0 z-50">
      {/* Container simulating mobile popup width */}
      <div className="w-full max-w-2xl bg-[#425cd6] rounded-[24px] shadow-2xl overflow-hidden font-sans pb-6 relative animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header Section */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-6">
            <button 
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`text-white transition ${currentStep === 1 ? "opacity-30 cursor-not-allowed" : "hover:opacity-80"}`}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            {/* Timer Badge */}
            <div className="bg-[#ffd200] text-[#fff] px-4 py-1.5 rounded-lg flex items-center gap-1.5 font-bold shadow-md text-sm">
              <span className="text-base"> <AlarmClockCheck /> </span>
              <span>{formatTime(timeLeft)}</span>
            </div>
            
            {/* Close Button */}
            <button onClick={onClose} className="text-white hover:opacity-80 transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Pagination/Steps */}
          <div className="flex justify-center gap-2 mb-4">
            {QUESTIONS.map((q) => {
              const isCurrent = q.id === currentStep;
              const isAnswered = !!savedAnswers[q.id];
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentStep(q.id)}
                  className={`w-10 h-10 rounded-full flex flex-col items-center justify-center font-medium text-xs border transition-all duration-200 ${
                    isCurrent
                      ? "bg-white text-[#425cd6] border-white font-bold scale-105 shadow-md"
                      : isAnswered 
                      ? "bg-white/20 text-white border-white font-semibold"
                      : "bg-transparent text-white border-white/40"
                  }`}
                >
                  <span>{q.id}</span>
                  {isAnswered && !isCurrent && <span className="text-[6px] mt-[-2px]">●</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* White Card Content Body */}
        <div className="mx-4 bg-white rounded-[24px] p-6 shadow-sm min-h-[380px] flex flex-col justify-between">
          <div>
            {/* Question Number & Text */}
            <span className="block font-bold text-gray-800 text-lg mb-1">{currentQuestion.id}.</span>
            <h2 className="text-gray-800 font-bold text-[15px] leading-relaxed mb-6">
              {currentQuestion.questionText}
            </h2>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => onSaveAnswer(currentQuestion.id, option.id)}
                    className={`w-full flex items-center rounded-xl border text-left transition-all overflow-hidden ${
                      isSelected
                        ? "border-[#5c75f2] bg-[#5c75f2] text-white shadow-md shadow-[#5c75f2]/20"
                        : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {/* Custom Checkbox Container */}
                    <div
                      className={`p-4 flex items-center justify-center border-r ${
                        isSelected ? "border-white/20 bg-white/10" : "border-gray-100"
                      }`}
                    >
                      {isSelected ? (
                        <CheckSquare className="w-5 h-5 text-white fill-white/20" />
                      ) : (
                        <Square className="w-5 h-5 text-blue-300" />
                      )}
                    </div>
                    
                    {/* Label Text */}
                    <span className="p-4 font-medium text-sm">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Navigation Help */}
          <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100 text-xs text-gray-400">
            <span>Select an option to save automatically</span>
            {currentStep < QUESTIONS.length && (
              <button 
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="text-[#425cd6] font-bold hover:underline"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}