import { TicketItem } from "@/features/ticket/components/TicketItem";
import { getTicket } from "../queries/getTicket";
import { NotFound } from "@/features/components/NotFound/NotFound";
import { RedirectToast } from "@/components/redirect-toast";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { homePath } from "@/app/utils/paths";
import { Separator } from "@/components/ui/separator";
import { getComments } from "@/features/comment/queries/getComments";
import { Comments } from "@/features/comment/components/Comments";

type TicketPageProps = {
  params: Promise<{
    ticketId: string;
  }>;
};

export default async function TicketPage({ params }: TicketPageProps) {
  const { ticketId } = await params;

  const ticketPromise = await getTicket(ticketId);
  const commentsPromise = await getComments(ticketId);

  const [foundTicket, comments] = await Promise.all([
    ticketPromise,
    commentsPromise,
  ]);

  if (!foundTicket) {
    return <NotFound />;
  }
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: "Tickets", href: homePath },
          { title: foundTicket.title },
        ]}
      />
      <Separator />
      <div className="flex justify-center animate-fade-from-top">
        <TicketItem
          ticket={foundTicket}
          comments={
            <Comments ticketId={ticketId} paginatedComments={comments} />
          }
          isDetail
        />
      </div>
      <RedirectToast />
    </div>
  );
}
