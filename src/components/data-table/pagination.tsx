import { useDataTableStore } from "@/stores/datatable-store";
import type { ApiPagination } from "@/types/api";
import type { FC } from "react";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from "../ui/pagination";
import { Button } from "../ui/button";
import { IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight } from "@tabler/icons-react";
import { getPaginationPages } from "@/lib/pagination";

export interface DataTablePaginationProps {
    pagination: ApiPagination;
}

export const DataTablePagination: FC<DataTablePaginationProps> = ({
    pagination,
}) => {
    const { page, setPage } = useDataTableStore();

    const pages = getPaginationPages(page, pagination.last_page);

    return (
        <div className="flex flex-col items-center gap-y-4 md:flex-row md:justify-between">
            <span className="text-sm text-muted-foreground text-nowrap">
                Showing {pagination?.from} to {pagination?.to} of {pagination?.total} entries
            </span>
            <Pagination className="justify-end">
                <PaginationContent>
                    <Button variant='outline' onClick={() => setPage(1)} disabled={page <= 1}>
                        <IconChevronsLeft />
                    </Button>
                    <Button variant='outline' onClick={() => setPage(page - 1)} disabled={page <= 1}>
                        <IconChevronLeft />
                    </Button>
                    {pages.map((page, index) =>
                        page === "ellipsis" ? (
                            <PaginationItem key={`ellipsis-${index}`}>
                                <PaginationEllipsis />
                            </PaginationItem>
                        ) : (
                            <PaginationItem key={page}>
                                <Button
                                    variant={pagination.current_page === page ? 'outline' : 'ghost'}
                                    onClick={() => setPage(Number(page))}
                                >
                                    {page}
                                </Button>
                            </PaginationItem>
                        )
                    )}
                    <Button variant='outline' onClick={() => setPage(pagination.last_page)} disabled={pagination.current_page >= pagination.last_page}>
                        <IconChevronsRight />
                    </Button>
                    <Button variant='outline' onClick={() => setPage(pagination.current_page + 1)} disabled={pagination.current_page >= pagination.last_page}>
                        <IconChevronRight />
                    </Button>
                </PaginationContent>
            </Pagination>
        </div>
    )
};