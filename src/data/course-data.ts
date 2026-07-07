import type {
  BreadcrumbLink,
  Comment,
  CourseMaterialColumn,
  CourseProgress,
  CourseTab,
  SocialLink,
  WeekModule,
} from "@/types/course";

export const breadcrumbLinks: BreadcrumbLink[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Course Details", href: "/courses/course-details", isActive: true },
];

export const courseTitle = "Starting SEO as your Home";

export const socialLinks: SocialLink[] = [
  { id: "facebook", label: "Share on Facebook", href: "#", icon: "facebook" },
  { id: "twitter", label: "Share on Twitter", href: "#", icon: "twitter" },
  { id: "linkedin", label: "Share on LinkedIn", href: "#", icon: "linkedin" },
  { id: "youtube", label: "Watch on YouTube", href: "#", icon: "youtube" },
];

export const courseMaterialColumns: CourseMaterialColumn[] = [
  { id: "col-1", duration: "3 weeks", lessons: 8, enrolled: 65, language: "English" },
  { id: "col-2", duration: "3 weeks", lessons: 8, enrolled: 65, language: "English" },
];

export const courseTabs: CourseTab[] = [
  { id: "curriculum", label: "Curriculum", href: "#curriculum", icon: "curriculum",  type: 'link' },
  { id: "comments", label: "Comments", href: "#comments", icon: "comments", type: 'link' },
  { id: "ask-question", label: "Ask a Question", href: "#ask-question", icon: "askQuestion", type: 'button' },
  { id: "leaderboard", label: "Leaderboard", href: "#leaderboard", icon: "leaderboard", type: 'button' },
];

export const comments: Comment[] = [
  {
    id: "comment-1",
    name: "Student Name Goes Here",
    date: "Oct 10, 2021",
    message:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incidunt ut labore et dolore magna aliqua.",
    initials: "SN",
    avatarVariant: 1,
  },
  {
    id: "comment-2",
    name: "Student Name Goes Here",
    date: "Oct 15, 2021",
    message:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incidunt ut labore et dolore magna aliqua.",
    initials: "SN",
    avatarVariant: 2,
  },
  {
    id: "comment-3",
    name: "Student Name Goes Here",
    date: "Oct 18, 2021",
    message:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incidunt ut labore et dolore magna aliqua.",
    initials: "SN",
    avatarVariant: 3,
  },
];

export const courseProgress: CourseProgress = {
  label: "You",
  percentage: 65,
};

export const weekModules: WeekModule[] = [
  {
    id: "week-1-4",
    range: "Week 1-4",
    description:
      "Advanced story telling techniques for writers: Personas, Characters and Plots",
    topics: [
      { id: "w1-t1", title: "Introduction", locked: true , type: "pdf"},
      { id: "w1-t2", title: "Course Overview", locked: true , type: "pdf"},
      {
        id: "w1-t3",
        title: "Course Overview",
        locked: false,
        badges: [
          { type: "questions", label: "0 QUESTION" },
          { type: "time", label: "10 MINUTES" },
        ],
        type: "pdf"
      },
      { id: "w1-t4", title: "Course Exercise / Reference Files", locked: true , type: "pdf"},
      {
        id: "w1-t5",
        title: "Code editor installation (Optional if you have one)",
        locked: true,
        type: "pdf"
      },
      { id: "w1-t6", title: "Embedding PHP in HTML,", locked: true , type: "quiz"},
    ],
  },
  {
    id: "week-5-8-a",
    range: "Week 5-8",
    description:
      "Advanced story telling techniques for writers: Personas, Characters and Plots",
    topics: [
      { id: "w2-t1", title: "Defining Functions", locked: true, type: "pdf" },
      { id: "w2-t2", title: "Function Parameters", locked: true, type: "pdf" },
      {
        id: "w2-t3",
        title: "Return Values from Functions",
        locked: false,
        badges: [
          { type: "questions", label: "2 QUESTION" },
          { type: "time", label: "15 MINUTES" },
        ],
        type: "pdf"
      },
      { id: "w2-t4", title: "Global Variable and Scope", locked: true, type: "pdf" },
      { id: "w2-t5", title: "Newer Way of creating a Constant", locked: true, type: "pdf" },
      { id: "w2-t6", title: "Constants", locked: true, type: "quiz" },
    ],
  },
  {
    id: "week-5-8-b",
    range: "Week 5-8",
    description:
      "Advanced story telling techniques for writers: Personas, Characters and Plots",
    topics: [
      { id: "w3-t1", title: "Defining Functions", locked: true, type: "pdf" },
      { id: "w3-t2", title: "Function Parameters", locked: true, type: "pdf" },
      {
        id: "w3-t3",
        title: "Return Values from Functions",
        locked: false,
        badges: [
          { type: "questions", label: "2 QUESTION" },
          { type: "time", label: "15 MINUTES" },
        ],
        type: "pdf"
      },
      { id: "w3-t4", title: "Global Variable and Scope", locked: true, type: "pdf" },
      { id: "w3-t5", title: "Newer Way of creating a Constant", locked: true, type: "pdf" },
      { id: "w3-t6", title: "Constants", locked: true, type: "quiz" },
    ],
  },
];
