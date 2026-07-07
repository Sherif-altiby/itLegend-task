import type { LucideIcon } from "lucide-react";

interface StatRowProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
}

export default function StatRow({ icon: Icon, label, value }: StatRowProps) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="flex items-center gap-2 text-sm text-text-secondary">
        <Icon aria-hidden="true" className="h-4 w-4 text-icon-string" />
        {label}
      </span>
      <span className="text-sm font-semibold text-text-primary">{value}</span>
    </div>
  );
}
