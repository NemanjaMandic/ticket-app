"use server";

import { getAuthOrRedirect } from "@/app/(authenticated)/tickets/queries/getAuthOrRedirect";
import { ticketPath } from "@/app/utils/paths";
import { isOwner } from "@/features/auth/utils/isOwner";
import {
  fromErrorToActionState,
  toActionState,
} from "@/features/ticket/components/TicketForm/utils";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const deleteComment = async (id: string) => {
  const { user } = await getAuthOrRedirect();
  const comment = await prisma.comment.findUnique({
    where: {
      id,
    },
  });
  if (!comment || !isOwner(user, comment)) {
    return toActionState("ERROR", "Not authorized");
  }
  try {
    await prisma.comment.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    return fromErrorToActionState(error);
  }
  revalidatePath(ticketPath(id));
  return toActionState("SUCCESS", "Comment deleted");
};
