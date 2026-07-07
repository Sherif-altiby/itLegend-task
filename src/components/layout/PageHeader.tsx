import Breadcrumb from "@/components/layout/Breadcrumb";
import type { BreadcrumbLink } from "@/types/course";

interface PageHeaderProps {
  breadcrumbLinks: BreadcrumbLink[];
  title: string;
}

export default function PageHeader({ breadcrumbLinks, title }: PageHeaderProps) {
  return (
    <header className="bg-page-bg">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <Breadcrumb links={breadcrumbLinks} />
        <h1 className="mt-3 text-2xl font-bold text-text-primary sm:text-[28px]">
          {title}
        </h1>
      </div>
    </header>
  );
}
