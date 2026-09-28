import { getTickets } from "@/app/(authenticated)/tickets/queries/getTickets";
import { searchParamsCache } from "@/features/ticket/utils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const untypedSearchParams = Object.fromEntries(searchParams);
  console.log(untypedSearchParams);

  const typedSearchParams = searchParamsCache.parse(untypedSearchParams);

  const { list, metadata } = await getTickets(undefined, typedSearchParams);
  return Response.json({ list, metadata });
}
