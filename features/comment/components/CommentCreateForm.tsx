"use client";
import { Textarea } from "@/components/ui/textarea";
import { createComment } from "../actions/createComment";
import { SubmitButton } from "@/components/form/SubmitButton";
import { Form } from "@/components/form/form";
import { useActionState } from "react";
import {
  ActionState,
  EMPTY_ACTION_STATE,
} from "@/features/ticket/components/TicketForm/utils";
import { FieldError } from "@/features/components/FieldError";
import { CommentWithMetadata } from "../types";

type CommentCreateFormProps = {
  ticketId: string;
  onCreateComment?: (newComment: CommentWithMetadata | undefined) => void;
};

export const CommentCreateForm = ({
  ticketId,
  onCreateComment,
}: CommentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createComment.bind(null, ticketId),
    EMPTY_ACTION_STATE,
  );

  const handleCreateComment = (
    actionState: ActionState<CommentWithMetadata | undefined>,
  ) => {
    if (onCreateComment) {
      onCreateComment(actionState.data);
    }
  };
  return (
    <Form
      action={action}
      actionState={actionState}
      onSuccess={handleCreateComment}
    >
      <Textarea
        className="border border-gray-300 rounded-md p-2"
        name="content"
        placeholder="What's on your mind ..."
      />
      <FieldError actionState={actionState} name="content" />
      <SubmitButton label="Comment" />
    </Form>
  );
};
