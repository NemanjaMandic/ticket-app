"use client";
import { Button } from "@/components/ui/button";
import { LucideTrash } from "lucide-react";
import { deleteComment } from "../actions/deleteComment";
import { useConfirmDialog } from "@/features/ticket/components/ConfirmDialog/useConfirmDialog";

export const CommentDeleteButton = ({
  id,
  onDeleteComment,
}: {
  id: string;
  onDeleteComment?: (commentId: string) => void;
}) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteComment.bind(null, id),
    trigger: (
      <Button variant="outline" size="icon">
        <LucideTrash className="h-4 w-4" />
      </Button>
    ),
    onSuccess: () => {
      if (onDeleteComment) {
        onDeleteComment(id);
      }
    },
  });
  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  );
};
