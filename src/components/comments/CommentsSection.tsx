import CommentForm from "@/components/comments/CommentForm";
import CommentItem from "@/components/comments/CommentItem";
import type { Comment } from "@/types/course";

interface CommentsSectionProps {
  comments: Comment[];
}

export default function CommentsSection({ comments }: CommentsSectionProps) {
  return (
    <section id="comments" aria-labelledby="comments-heading">
      <h2 id="comments-heading" className="text-lg font-bold text-text-primary">
        Comments
      </h2>
      <ul className="divide-y divide-border-light">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </ul>
      <CommentForm />
    </section>
  );
}
