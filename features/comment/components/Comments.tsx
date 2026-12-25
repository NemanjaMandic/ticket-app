"use client";
import { CardCompact } from "@/features/components/CardCompact";
import { CommentCreateForm } from "./CommentCreateForm";
import { CommentItem } from "./CommentItem";
import { CommentDeleteButton } from "./CommentDeleteButton";
import { CommentWithMetadata } from "../types";
import { Button } from "@/components/ui/button";
import { getComments } from "../queries/getComments";
import { useState } from "react";

type CommentsProps = {
  ticketId: string;
  paginatedComments: {
    list: CommentWithMetadata[];
    metadata: {
      count: number;
      hasNextPage: boolean;
    };
  };
};

export const Comments = ({ ticketId, paginatedComments }: CommentsProps) => {
  // const comments = paginatedComments.list;
  const [comments, setComments] = useState<CommentWithMetadata[]>(
    paginatedComments.list,
  );

  const [metadata, setMetadata] = useState(paginatedComments.metadata);

  const handleMore = async () => {
    const morePaginatedComments = await getComments(ticketId, comments.length);
    const moreComments = morePaginatedComments.list;
    setComments((prevComments) => [...prevComments, ...moreComments]);
    setMetadata(morePaginatedComments.metadata);
    console.log("Load more comments", moreComments);
  };

  const handleDeleteComment = (commentId: string) => {
    setComments((prevComments) =>
      prevComments.filter((comment) => comment.id !== commentId),
    );
    setMetadata((prevMetadata) => ({
      ...prevMetadata,
      count: prevMetadata.count - 1,
    }));
  };

  const handleCreateComment = (newComment: CommentWithMetadata | undefined) => {
    if (!newComment) return;
    setComments((prevComments) => [newComment, ...prevComments]);
    setMetadata((prevMetadata) => ({
      ...prevMetadata,
      count: prevMetadata.count + 1,
    }));
  };

  return (
    <>
      <CardCompact
        title="Create Comment"
        description={"A new comment will be created"}
        content={
          <CommentCreateForm
            ticketId={ticketId}
            onCreateComment={handleCreateComment}
          />
        }
      />
      <div className="flex flex-col gap-y-2 ml-8">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            buttons={[
              ...(comment.idOwner
                ? [
                    <CommentDeleteButton
                      key="0"
                      id={comment.id}
                      onDeleteComment={handleDeleteComment}
                    />,
                  ]
                : []),
            ]}
          />
        ))}
      </div>
      <div className="flex flex-col justify-center ml-8">
        <Button
          variant="ghost"
          onClick={handleMore}
          disabled={!metadata.hasNextPage}
        >
          More
        </Button>
      </div>
    </>
  );
};
