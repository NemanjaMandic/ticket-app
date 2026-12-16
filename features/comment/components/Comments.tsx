import { CardCompact } from "@/features/components/CardCompact";
import { CommentCreateForm } from "./CommentCreateForm";
import { getComments } from "../queries/getComments";
import { CommentItem } from "./CommentItem";
import { getAuthOrRedirect } from "@/app/(authenticated)/tickets/queries/getAuthOrRedirect";
import { CommentDeleteButton } from "./CommentDeleteButton";
import { isOwner } from "@/features/auth/utils/isOwner";
import { getAuth } from "@/features/auth/queries/getAuth";

type CommentsProps = {
  ticketId: string;
};

export const Comments = async ({ ticketId }: CommentsProps) => {
  const comments = await getComments(ticketId);
  const { user } = await getAuth();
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
              ...(isOwner(user, comment)
                ? [<CommentDeleteButton key="0" id={comment.id} />]
                : []),
            ]}
          />
        ))}
      </div>
    </>
  );
};
