import { Card } from "@/components/ui/card";
import { CommentWithMetadata } from "../types";
import { Button } from "@/components/ui/button";
import { LucideTrash } from "lucide-react";
import { CommentDeleteButton } from "./CommentDeleteButton";
import { getAuthOrRedirect } from "@/app/(authenticated)/tickets/queries/getAuthOrRedirect";
import { isOwner } from "@/features/auth/utils/isOwner";

type CommentItemProps = {
  comment: CommentWithMetadata;
  buttons: React.ReactNode[];
};

const CommentItem = async ({ comment, buttons }: CommentItemProps) => {
  const { user } = await getAuthOrRedirect();

  return (
    <div className="flex gap-x-2">
      <Card className="p-4 flex-1 flex flex-col gap-y-1">
        <div className="flex justify-between">
          <p className="text-sm text-muted-foreground">
            {comment.user?.username ?? "Deleted User"}
          </p>
          <p className="text-sm text-muted-foreground">
            {comment.createdAt.toLocaleString()}
          </p>
        </div>
        <p className="whitespace-pre-line">{comment.content}</p>
      </Card>

      <div className="flex flex-col gap-y-1">{buttons}</div>
    </div>
  );
};

export { CommentItem };
