import CourseMaterials from "@/components/course/CourseMaterials";
import VideoPlayer from "@/components/course/VideoPlayer";
import CommentsSection from "@/components/comments/CommentsSection";
import PageHeader from "@/components/layout/PageHeader";
import TopicsSidebar from "@/components/sidebar/TopicsSidebar";
import {
  breadcrumbLinks,
  comments,
  courseMaterialColumns,
  courseProgress,
  courseTabs,
  courseTitle,
  weekModules,
} from "@/data/course-data";
import CourseTabs from "@/components/course/CourseTabs";

export default function CourseDetailsPage() {
  return (
    <div className="min-h-screen bg-body-bg">
      <PageHeader breadcrumbLinks={breadcrumbLinks} title={courseTitle} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            <div className="flex flex-col gap-4">
              <VideoPlayer title={courseTitle} />
              <CourseTabs tabs={courseTabs} />
            </div>

            <CourseMaterials columns={courseMaterialColumns} />

            <CommentsSection comments={comments} />
          </div>

          <div className="lg:col-span-1">
            <TopicsSidebar weeks={weekModules} progress={courseProgress} />
          </div>
        </div>
      </main>
    </div>
  );
}
