"use client";

import { X } from "lucide-react";
import { useEffect, useMemo, type MouseEvent } from "react";
import Avatar from "@/components/ui/Avatar";

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  points: number;
  avatarInitials: string;
  avatarVariant: 1 | 2 | 3;
  isCurrentUser?: boolean;
}

interface LeaderboardPopupProps {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  entries: LeaderboardEntry[];
  /** 0-100: what share of classmates the current student is currently beating. */
  studentPercentile: number;
}

 
function getCoachMessage(percentile: number): string {
  const p = Math.max(0, Math.min(100, Math.round(percentile)));

  const tiers: { min: number; messages: string[] }[] = [
    {
      min: 90,
      messages: [
        `يا وحش يا بطل 🔥 أداؤك في الكورس ده أفضل من ${p}% من باقي الطلبة.. كده تحفة، استمر على المستوى ده 💪`,
        `تجنن كده يا نجم ⭐ أنت أفضل من ${p}% من زمايلك في الكورس، متوقفش دلوقتي 👏`,
      ],
    },
    {
      min: 70,
      messages: [
        `عظيم يا صديقي.. أداؤك في الكورس ده أفضل من ${p}% من باقي الطلبة. كمل، عايز أشوف اسمك في الليدر بورد هنا 💪`,
        `شغل حلو يا كبير 😊 أنت أفضل من ${p}% من زمايلك، دفعة كمان وهتوصل الأول 🚀`,
      ],
    },
    {
      min: 40,
      messages: [
        `مش وحش خالص بس لسه قدامك مجهود، أنت أفضل من ${p}% بس. يلا ركز شوية كمان وهتفرق 👍`,
        `كويس يا صاحبي بس ينفع أحسن من كده، أفضل من ${p}% لحد دلوقتي.. شمّر عن ساعديك 💪`,
      ],
    },
    {
      min: 0,
      messages: [
        `يا صاحبي لازم تشد حيلك أوي 😤 أداؤك دلوقتي أقل من كتير من زمايلك. يلا مفيش وقت نضيعه، ابدأ دلوقتي 💪`,
        `لسه بدري عليك يا بطل، بس المستوى ده مش مستوايك. اتحرك بقى وثبت لنفسك إنك تقدر 🔥`,
      ],
    },
  ];

  const tier = tiers.find((t) => p >= t.min) ?? tiers[tiers.length - 1];
  return tier.messages[p % tier.messages.length];
}

function getRankBadgeClasses(rank: number): string {
  if (rank === 1) return "bg-rank-gold text-text-on-primary";
  if (rank === 2) return "bg-rank-silver text-text-on-primary";
  if (rank === 3) return "bg-rank-bronze text-text-on-primary";
  return "border border-border bg-surface text-text-secondary";
}

export default function LeaderboardPopup({
  isOpen,
  onClose,
  courseName,
  entries,
  studentPercentile,
}: LeaderboardPopupProps) {
  const coachMessage = useMemo(
    () => getCoachMessage(studentPercentile),
    [studentPercentile]
  );

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50  p-4"
      onClick={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="leaderboard-title"
        className="flex max-h-[85vh] w-full max-w-sm flex-col rounded-2xl bg-surface p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 text-center">
            <p className="text-xs font-medium text-leaderboard-eyebrow">
              {courseName}
            </p>
            <h2
              id="leaderboard-title"
              className="mt-0.5 text-lg font-bold text-leaderboard-title"
            >
              Leaderboard
            </h2>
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

        <div className="relative mt-4 rounded-xl bg-page-bg p-4 pr-14">
          <p
            dir="rtl"
            className="text-right text-sm leading-relaxed text-leaderboard-message"
          >
            {coachMessage}
          </p>
          <span aria-hidden="true" className="absolute right-3 top-3 text-2xl">
            💪
          </span>
        </div>

        <ul className="mt-5 flex flex-col gap-3 overflow-y-auto">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${
                entry.isCurrentUser
                  ? "border-primary bg-primary-light"
                  : "border-border bg-surface-muted"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${getRankBadgeClasses(
                  entry.rank
                )}`}
              >
                {entry.rank}
              </span>
              <Avatar
                initials={entry.avatarInitials}
                variant={entry.avatarVariant}
                size="sm"
              />
              <span className="flex-1 truncate text-sm font-medium text-text-primary">
                {entry.name}
              </span>
              <span className="text-sm font-semibold text-text-secondary">
                {entry.points} pts
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}