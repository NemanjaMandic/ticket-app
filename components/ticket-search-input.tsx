"use client";
import { searchParser } from "@/features/ticket/utils";
import { useQueryState } from "nuqs";
import { SearchInput } from "./search-input";

type TicketSearchInputProps = {
  placeholder: string;
};
export const TicketSearchInput = ({ placeholder }: TicketSearchInputProps) => {
  const [search, setSearch] = useQueryState("search", searchParser);

  return (
    <SearchInput
      value={search}
      placeholder={placeholder}
      onChange={setSearch}
    />
  );
};
