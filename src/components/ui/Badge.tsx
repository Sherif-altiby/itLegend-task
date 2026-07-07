import type { TopicBadgeType } from "@/types/course";

interface BadgeProps {
  type: TopicBadgeType;
  label: string;
}

const badgeStyles: Record<TopicBadgeType, string> = {
  questions: "bg-badge-green-bg text-badge-green-text",
  time: "bg-badge-pink-bg text-badge-pink-text",
};

export default function Badge({ type, label }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide whitespace-nowrap ${badgeStyles[type]}`}
    >
      {label}
    </span>
  );
}
