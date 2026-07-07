import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbLink } from "@/types/course";

interface BreadcrumbProps {
  links: BreadcrumbLink[];
}

export default function Breadcrumb({ links }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {links.map((link, index) => (
          <li key={link.href} className="flex items-center gap-1.5">
            {link.isActive ? (
              <span className="font-medium text-text-primary" aria-current="page">
                {link.label}
              </span>
            ) : (
              <Link
                href={link.href}
                className="text-text-breadcrumb transition-colors hover:text-text-primary"
              >
                {link.label}
              </Link>
            )}
            {index < links.length - 1 && (
              <ChevronRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-text-breadcrumb"
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
