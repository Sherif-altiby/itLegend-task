import Avatar from "@/components/ui/Avatar";
import type { Comment } from "@/types/course";

interface CommentItemProps {
  comment: Comment;
}

export default function CommentItem({ comment }: CommentItemProps) {
  return (
    <li className="flex gap-4 py-5">
      <Avatar initials={comment.initials} variant={comment.avatarVariant} />
      <div>
        <div>
          <p className="font-semibold text-[#1a1d1fad]">{comment.name}</p>
          <time className=" text-text-muted">{comment.date}</time>
        </div>
        <p className="mt-1 leading-relaxed text-text-secondary">
          {comment.message}
        </p>
      </div>
    </li>
  );
}
