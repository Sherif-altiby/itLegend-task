import CourseProgressBar from "@/components/sidebar/CourseProgressBar";
import WeekCard from "@/components/sidebar/WeekCard";
import type { CourseProgress, WeekModule } from "@/types/course";

interface TopicsSidebarProps {
  weeks: WeekModule[];
  progress: CourseProgress;
}

export default function TopicsSidebar({ weeks, progress }: TopicsSidebarProps) {
  return (
    <aside aria-labelledby="topics-heading">
      <h2 id="topics-heading" className="text-lg font-bold text-text-primary">
        Topics for This Course
      </h2>

      <CourseProgressBar label={progress.label} percentage={progress.percentage} />

      <div className="flex flex-col gap-6">
        {weeks.map((week) => (
          <div key={week.id} className=" border border-border bg-surface">
            <WeekCard week={week} />
          </div>
        ))}
      </div>
    </aside>
  );
}
