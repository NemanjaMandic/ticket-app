import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type PageAndSize = {
  page: number;
  size: number;
};
type PaginationProps = {
  pagination: PageAndSize;
  onPagination: (pagination: PageAndSize) => void;
  paginatedMetadata: {
    count: number;
    hasNextPage: boolean;
  };
};

export const Pagination = ({
  pagination,
  onPagination,
  paginatedMetadata: { count, hasNextPage },
}: PaginationProps) => {
  const startOffset = pagination.page * pagination.size + 1;
  const endOffset = startOffset - 1 + pagination.size;
  const actualEndOffset = Math.min(endOffset, count);
  const label = `${startOffset} - ${actualEndOffset} of ${count}`;

  const handlePrevPageClick = () => {
    onPagination({ ...pagination, page: pagination.page - 1 });
  };

  const handleNextPageClick = () => {
    onPagination({ ...pagination, page: pagination.page + 1 });
  };

  const handleChangeSize = (size: string) => {
    onPagination({ page: 0, size: Number(size) });
  };

  const nextButton = (
    <Button
      disabled={!hasNextPage}
      variant="outline"
      size="sm"
      onClick={handleNextPageClick}
    >
      Next
    </Button>
  );

  const prevButton = (
    <Button
      disabled={pagination.page < 1}
      variant="outline"
      size="sm"
      onClick={handlePrevPageClick}
    >
      Previous
    </Button>
  );

  const sizeButton = (
    <Select
      defaultValue={pagination.size.toString()}
      onValueChange={handleChangeSize}
    >
      <SelectTrigger className="h-[36px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="5">5</SelectItem>
        <SelectItem value="10">10</SelectItem>
        <SelectItem value="25">25</SelectItem>
        <SelectItem value="50">50</SelectItem>
        <SelectItem value="100">100</SelectItem>
      </SelectContent>
    </Select>
  );

  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex gap-x-2">
        {sizeButton}
        {prevButton}
        {nextButton}
      </div>
    </div>
  );
};
