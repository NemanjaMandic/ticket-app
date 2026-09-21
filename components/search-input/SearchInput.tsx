"use client";

import { useDebouncedCallback } from "use-debounce";
import { Input } from "../ui/input";

type SearchInputProps = {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};
export const SearchInput = ({
  value,
  placeholder,
  onChange,
}: SearchInputProps) => {
  const handleSearch = useDebouncedCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.value);
    },
    250,
  );
  return (
    <div className="max-w-[420px] w-full">
      <Input
        defaultValue={value}
        placeholder={placeholder}
        onChange={handleSearch}
      />
    </div>
  );
};
