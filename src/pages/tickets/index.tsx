import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { getTickets } from "@/api/tickets";
import { useQuery } from "@tanstack/react-query";
import { useDataTableStore } from "@/stores/datatable-store";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import TicketsView from "./view";
import { ticketsTableColumns } from "./data";

const Tickets = () => {
    const [tempPriorityFilter, setTempPriorityFilter] = useState<string | null>(null);
    const [tempStatusFilter, setTempStatusFilter] = useState<string | null>(null);

    const { search, limit, page, filters, setOpenFiltersDialog, setFilters, resetDataTable } = useDataTableStore();
    const [debouncedSearch] = useDebounce(search, 300);

    const { priorityFilter, statusFilter } = useMemo(() => ({
        priorityFilter: filters.find((filter) => filter.key === 'priority')?.value,
        statusFilter: filters.find((filter) => filter.key === 'status')?.value,
    }), [filters]);

    const { data: tickets, isLoading: isTicketsLoading, isError: isTicketsError, refetch: refetchTickets } = useQuery({
        queryKey: [
            'tickets',
            debouncedSearch,
            limit,
            page,
            priorityFilter,
            statusFilter,
        ],
        queryFn: () => getTickets(
            debouncedSearch,
            limit,
            page,
            priorityFilter ? Number(priorityFilter) : undefined,
            statusFilter ? Number(statusFilter) : undefined
        ),
    });

    const ticketsTable = useReactTable({
        data: tickets?.data || [],
        columns: ticketsTableColumns,
        getCoreRowModel: getCoreRowModel(),
    });

    const handleApplyFilters = useCallback(() => {
        const newFilters = [] as { key: string; value: string | number | boolean }[];

        if (tempPriorityFilter) {
            newFilters.push({ key: 'priority', value: Number(tempPriorityFilter) });
        }

        if (tempStatusFilter) {
            newFilters.push({ key: 'status', value: Number(tempStatusFilter) });
        }

        setFilters(newFilters);
        setOpenFiltersDialog(false);
    }, [setFilters, tempPriorityFilter, tempStatusFilter, setOpenFiltersDialog]);

    const handleResetFilters = useCallback(() => {
        setTempPriorityFilter(null);
        setTempStatusFilter(null);
        setFilters([]);
        setOpenFiltersDialog(false);
    }, [setFilters, setOpenFiltersDialog]);

    useEffect(() => {
        resetDataTable();
    }, []);

    return <TicketsView
        paginaton={tickets?.meta!}
        ticketsTable={ticketsTable}
        tempPriorityFilter={tempPriorityFilter}
        tempStatusFilter={tempStatusFilter}
        isTicketsLoading={isTicketsLoading}
        isTicketsError={isTicketsError}
        setTempPriorityFilter={setTempPriorityFilter}
        setTempStatusFilter={setTempStatusFilter}
        refetchTickets={refetchTickets}
        handleApplyFilters={handleApplyFilters}
        handleResetFilters={handleResetFilters}
    />;
};

export default Tickets;