"use client";
import {
  paginationOptions,
  paginationParser,
  searchParser,
} from "@/features/ticket/utils";
import { useQueryState, useQueryStates } from "nuqs";
import { Pagination } from "./pagination";
import { useEffect, useRef } from "react";

type TicketPaginationProps = {
  paginatedTicketMetadata: {
    count: number;
    hasNextPage: boolean;
  };
};
export const TicketPagination = ({
  paginatedTicketMetadata,
}: TicketPaginationProps) => {
  const [search] = useQueryState("search", searchParser);

  const [pagination, setPagination] = useQueryStates(
    paginationParser,
    paginationOptions,
  );

  const prevSearch = useRef(search);

  useEffect(() => {
    if (search === prevSearch.current) return;
    prevSearch.current = search;
    setPagination({ ...pagination, page: 0 });
  }, [pagination, search, setPagination]);

  return (
    <Pagination
      paginatedMetadata={paginatedTicketMetadata}
      pagination={pagination}
      onPagination={setPagination}
    />
  );
};
