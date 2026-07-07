import CourseMaterialCard from "@/components/course/CourseMaterialCard";
import type { CourseMaterialColumn } from "@/types/course";

interface CourseMaterialsProps {
  columns: CourseMaterialColumn[];
}

export default function CourseMaterials({ columns }: CourseMaterialsProps) {
  return (
    <section id="curriculum" aria-labelledby="course-materials-heading">
      <h2
        id="course-materials-heading"
        className="mb-4 text-lg font-bold text-text-primary"
      >
        Course Materials
      </h2>
      <div className="flex flex-col gap-4 sm:flex-row shadow-[var(--color-shadow-soft)] rounded-md">
        {columns.map((column) => (
          <CourseMaterialCard key={column.id} data={column} />
        ))}
      </div>
    </section>
  );
}
