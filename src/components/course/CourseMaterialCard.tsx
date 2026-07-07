import { Clock, Globe2, Layers, Users } from "lucide-react";
import StatRow from "@/components/course/StatRow";
import type { CourseMaterialColumn } from "@/types/course";

interface CourseMaterialCardProps {
  data: CourseMaterialColumn;
}

export default function CourseMaterialCard({ data }: CourseMaterialCardProps) {
  return (
    <div className="flex-1 divide-y divide-border-light rounded-lg  px-4">
      <StatRow icon={Clock} label="Duration:" value={data.duration} />
      <StatRow icon={Layers} label="Lessons:" value={data.lessons} />
      <StatRow icon={Users} label="Enrolled:" value={`${data.enrolled} students`} />
      <StatRow icon={Globe2} label="Language:" value={data.language} />
    </div>
  );
}
