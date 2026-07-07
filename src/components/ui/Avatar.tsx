import Image from "next/image";

interface AvatarProps {
  initials: string;
  variant: 1 | 2 | 3;
  size?: "sm" | "md";
}

const variantStyles: Record<1 | 2 | 3, string> = {
  1: "bg-avatar-1-bg",
  2: "bg-avatar-2-bg",
  3: "bg-avatar-3-bg",
};

const sizeStyles: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
};

export default function Avatar({
  variant,
  size = "md",
}: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      <Image
        src="/user.png"
        alt="User avatar"
        fill
        className="object-cover"
      />
    </span>
  );
}