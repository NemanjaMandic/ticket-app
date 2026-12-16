import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TICKET_ICONS } from "@/features/constants";
import clsx from "clsx";
import { DetailButton } from "./components/DetailButton";
import { Prisma } from "@/lib/generated/prisma/client";
import EditButton from "./components/EditButton";
import { toCurrencyFromCent } from "@/app/utils/currency";
import { TicketMoreMenu } from "@/components/ticket-more-menu";

import { LucideMoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAuth } from "@/features/auth/queries/getAuth";
import { isOwner } from "@/features/auth/utils/isOwner";
import { Comments } from "@/features/comment/components/Comments";

export type TicketProps = {
  ticket: Prisma.TicketGetPayload<{
    include: { user: { select: { username: true } } };
  }>;
  isDetail?: boolean;
};

export const TicketItem = async ({ ticket, isDetail = false }: TicketProps) => {
  const { user } = await getAuth();
  const isTicketOwner = isOwner(user, ticket);
  const editButton = isTicketOwner ? <EditButton ticketId={ticket.id} /> : null;

  const detailButton = <DetailButton ticketId={ticket.id} />;

  const moreMenu = isTicketOwner ? (
    <TicketMoreMenu
      ticket={ticket}
      trigger={
        <Button variant="outline" size="icon">
          <LucideMoreVertical className="h-4 w-4" />
        </Button>
      }
    />
  ) : null;
  return (
    <div
      className={clsx("flex flex-col w-full gap-y-4", {
        "max-w-[420px]": !isDetail,
        "max-w-[650px]": isDetail,
      })}
    >
      <div className="flex gap-x-2">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex gap-x-2">
              <>{TICKET_ICONS[ticket.status]}</>
              <span>{ticket.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span
              className={clsx("text-sm text-slate-500", {
                "line-through": ticket.status === "DONE",
                "line-clamp-3": !isDetail,
              })}
            >
              {ticket.content}
            </span>
          </CardContent>
          <CardFooter className="flex justify-between">
            <p className="text-sm text-muted-foreground">
              {ticket.deadline} by {ticket.user.username}
            </p>
            <p className="text-sm text-muted-foreground">
              {toCurrencyFromCent(ticket.bounty)} €
            </p>
          </CardFooter>
        </Card>
        <div className="flex flex-col gap-y-1">
          {isDetail ? (
            <>
              {editButton}
              {moreMenu}
            </>
          ) : (
            <>
              {detailButton}
              {editButton}
            </>
          )}
        </div>
      </div>
      {isDetail && <Comments ticketId={ticket.id} />}
    </div>
  );
};
