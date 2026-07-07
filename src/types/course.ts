export interface BreadcrumbLink {
  label: string;
  href: string;
  isActive?: boolean;
}

export type TopicBadgeType = "questions" | "time";

export interface TopicBadge {
  type: TopicBadgeType;
  label: string;
}

export interface Topic {
  id: string;
  title: string;
  locked: boolean;
  badges?: TopicBadge[];
  type: "pdf" | "quiz"
}

export interface WeekModule {
  id: string;
  range: string;
  description: string;
  topics: Topic[];
}

export interface CourseStat {
  id: string;
  label: string;
  value: string;
}

export interface CourseMaterialColumn {
  id: string;
  duration: string;
  lessons: number;
  enrolled: number;
  language: string;
}

export interface Comment {
  id: string;
  name: string;
  date: string;
  message: string;
  initials: string;
  avatarVariant: 1 | 2 | 3;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: "facebook" | "twitter" | "linkedin" | "youtube";
}

export interface CourseProgress {
  label: string;
  percentage: number;
}

export type CourseTabIcon = "curriculum" | "comments" | "askQuestion" | "leaderboard";


export interface CourseTab {
  id: string;
  label: string;
  href: string;
  icon: CourseTabIcon;
  isActive?: boolean;
  type: 'link' | 'button';
}
