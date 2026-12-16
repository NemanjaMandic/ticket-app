import { CardCompact } from "@/features/components/CardCompact";
import { CommentCreateForm } from "./CommentCreateForm";
import { CommentItem } from "./CommentItem";
import { CommentDeleteButton } from "./CommentDeleteButton";
import { CommentWithMetadata } from "../types";

type CommentsProps = {
  ticketId: string;
  comments?: CommentWithMetadata[];
};

export const Comments = ({ ticketId, comments = [] }: CommentsProps) => {
  return (
    <>
      <CardCompact
        title="Create Comment"
        description={"A new comment will be created"}
        content={<CommentCreateForm ticketId={ticketId} />}
      />
      <div className="flex flex-col gap-y-2 ml-8">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            buttons={[
              ...(comment.idOwner
                ? [<CommentDeleteButton key="0" id={comment.id} />]
                : []),
            ]}
          />
        ))}
      </div>
    </>
  );
};
