"use client";

import { useScrollTriggeredCount } from "@/hooks/useScrollTriggeredCount";

interface CourseProgressBarProps {
  label: string;
  percentage: number;
}

export default function CourseProgressBar({
  label,
  percentage,
}: CourseProgressBarProps) {
  const { value: animatedPercentage, elementRef } = useScrollTriggeredCount(
    percentage
  );

  // Keep the marker from visually overflowing the track's rounded ends.
  const markerPosition = Math.min(Math.max(animatedPercentage, 4), 96);

  return (
    <div ref={elementRef} className="mt-9 mb-8">
      <div
        role="progressbar"
        aria-label={`${label} progress`}
        aria-valuenow={animatedPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative h-1 w-full rounded-full bg-progress-track"
      >
        <div
          className="h-1 rounded-full bg-progress-fill"
          style={{ width: `${animatedPercentage}%` }}
        />

        {/* "You" marker: bubble + tail, follows the leading edge of the fill */}
        <div
          className="absolute bottom-full mb-2 flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${markerPosition}%` }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-progress-bubble-border bg-progress-bubble-bg text-[10px] font-medium text-progress-label shadow-sm">
            {label}
          </span>
           
        </div>

        {/* Percentage readout, also follows the leading edge of the fill */}
        <span
          aria-hidden="true"
          className="absolute top-full mt-2 -translate-x-1/2 text-sm font-semibold text-progress-label"
          style={{ left: `${markerPosition}%` }}
        >
          {animatedPercentage}%
        </span>
      </div>
    </div>
  );
}
