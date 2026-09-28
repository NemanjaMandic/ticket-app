import { getTicket } from "@/app/(authenticated)/tickets/queries/getTicket";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ ticketId: string }> },
) {
  const { ticketId } = await params;
  const response = await getTicket(ticketId);
  return Response.json(response);
}
