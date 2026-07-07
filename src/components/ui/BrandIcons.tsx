import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-8.06h2.7l.4-3.14h-3.1V7.9c0-.91.25-1.53 1.56-1.53h1.66V3.56C15.94 3.4 15 3.32 13.9 3.32c-2.35 0-3.96 1.43-3.96 4.06v2.42H7.24v3.14h2.7V21h3.56Z" />
    </svg>
  );
}

export function TwitterIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M21 6.4c-.66.3-1.36.5-2.1.6a3.6 3.6 0 0 0 1.6-2 7.2 7.2 0 0 1-2.3.87 3.6 3.6 0 0 0-6.2 3.3A10.2 10.2 0 0 1 4.6 4.8a3.6 3.6 0 0 0 1.1 4.8c-.58-.02-1.13-.18-1.6-.44v.05a3.6 3.6 0 0 0 2.9 3.53c-.53.15-1.1.17-1.64.06a3.6 3.6 0 0 0 3.36 2.5A7.24 7.24 0 0 1 3 16.8a10.2 10.2 0 0 0 5.5 1.6c6.6 0 10.2-5.47 10.2-10.2 0-.16 0-.31-.01-.47A7.3 7.3 0 0 0 21 6.4Z" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20h-3.37v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V20H9.5V8.5h3.24v1.57h.05c.45-.85 1.55-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18V20Z" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12a15 15 0 0 0-.34-3.3 2.5 2.5 0 0 0-1.76-1.76A55 55 0 0 0 12 6.6a55 55 0 0 0-7.9.34A2.5 2.5 0 0 0 2.34 8.7 15 15 0 0 0 2 12a15 15 0 0 0 .34 3.3 2.5 2.5 0 0 0 1.76 1.76 55 55 0 0 0 7.9.34 55 55 0 0 0 7.9-.34 2.5 2.5 0 0 0 1.76-1.76A15 15 0 0 0 22 12Zm-12.1 3.3V8.7L15.4 12l-5.5 3.3Z" />
    </svg>
  );
}
