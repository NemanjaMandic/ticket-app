"use client";
import { useQueryStates } from "nuqs";
import { SortSelect, SortSelectOptions } from "./sort-select";
import { sortOptions, sortParser } from "@/features/ticket/utils";

type TicketSortSelectProps = {
  options: SortSelectOptions[];
};
export const TicketSortSelect = ({ options }: TicketSortSelectProps) => {
  const [sort, setSort] = useQueryStates(sortParser, sortOptions);
  return <SortSelect value={sort} options={options} onValueChange={setSort} />;
};
