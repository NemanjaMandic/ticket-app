"use client";
import { Textarea } from "@/components/ui/textarea";
import { createComment } from "../actions/createComment";
import { SubmitButton } from "@/components/form/SubmitButton";
import { Form } from "@/components/form/form";
import { useActionState } from "react";
import { EMPTY_ACTION_STATE } from "@/features/ticket/components/TicketForm/utils";
import { FieldError } from "@/features/components/FieldError";

type CommentCreateFormProps = {
  ticketId: string;
};

export const CommentCreateForm = ({ ticketId }: CommentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createComment.bind(null, ticketId),
    EMPTY_ACTION_STATE,
  );
  return (
    <Form action={action} actionState={actionState}>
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
