"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import TopicItem from "@/components/sidebar/TopicItem";
import type { WeekModule } from "@/types/course";

interface WeekCardProps {
  week: WeekModule;
}

export default function WeekCard({ week }: WeekCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border p-5 last:border-b-0">
      {/* Header */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left md:cursor-default"
      >
        <h3 className="font-semibold text-text-primary">
          {week.range}
        </h3>

        {/* Toggle icon – only on small screens */}
        <span className="md:hidden">
          {open ? (
            <Minus className="h-4 w-4 text-icon-strong" />
          ) : (
            <Plus className="h-4 w-4 text-icon-strong" />
          )}
        </span>
      </button>

      {/* Collapsible content */}
      <div
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          md:overflow-visible md:max-h-none
          ${open ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}
          md:opacity-100
        `}
      >
        <p className="mt-1 text-xs leading-relaxed text-text-muted">
          {week.description}
        </p>

        <ul className="mt-2 divide-y divide-border-light">
          {week.topics.map((topic) => (
            <TopicItem key={topic.id} topic={topic} />
          ))}
        </ul>
      </div>
    </div>
  );
}