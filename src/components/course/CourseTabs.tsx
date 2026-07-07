"use client"
import { BookOpenCheck, HelpCircle, MessageSquare, Trophy } from "lucide-react";
import type { CourseTab, CourseTabIcon } from "@/types/course";
import Link from "next/link";
import { useState } from "react";
import AskQuestionPopup from "./AskQuestionPopup";
import LeaderboardPopup from "./LeaderboardPopup";

interface CourseTabsProps {
  tabs: CourseTab[];
}

const iconMap: Record<CourseTabIcon, typeof BookOpenCheck> = {
  curriculum: BookOpenCheck,
  comments: MessageSquare,
  askQuestion: HelpCircle,
  leaderboard: Trophy,
};

export default function CourseTabs({ tabs }: CourseTabsProps) {
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  return (
    <nav aria-label="Course sections">
      <ul className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const Icon = iconMap[tab.icon];

          const className = `flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${tab.isActive
              ? "border-primary bg-primary-light text-primary"
              : "border-border bg-surface text-text-secondary hover:border-primary hover:text-primary"
            }`;

          return (
            <li key={tab.id}>
              {tab.type === "link" ? (
                <Link
                  href={tab.href ?? "#"}
                  aria-current={tab.isActive ? "page" : undefined}
                  className={className}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {tab.label}
                </Link>
              ) : (
                <button
                  type="button"
                  className={className}
                  aria-pressed={tab.isActive}
                  onClick={() => {
                    if (tab.id === "ask-question") {
                      setIsAskOpen(true);
                    } else {
                      setIsLeaderboardOpen(true);
                    }
                  }}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {tab.label}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <AskQuestionPopup
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
        onSubmit={(q) => console.log("submitted:", q)}
      />

      <LeaderboardPopup
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        courseName="Starting SEO as your Home"
        studentPercentile={82}
        entries={[
          { id: "1", rank: 2, name: "You", points: 810, avatarInitials: "ME", avatarVariant: 2, isCurrentUser: true },
        ]}
      />
    </nav>
  );
}
