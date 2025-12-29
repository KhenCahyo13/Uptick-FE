import { useQuery } from "@tanstack/react-query";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";

import { getTickets, getTicketsOverview } from "@/api/tickets";
import { useDataTableStore } from "@/stores/datatable-store";

import { ticketsTableColumns } from "./data";
import TicketsView from "./view";
import { useComponentsStore } from "@/stores/components";

const Tickets = () => {
    const [tempPriorityFilter, setTempPriorityFilter] = useState<string | null>(null);
    const [tempStatusFilter, setTempStatusFilter] = useState<string | null>(null);

    const { setOpenCreateTicketSheet } = useComponentsStore();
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

    const { data: ticketsOverview, isLoading: isTicketsOverviewLoading, isError: isTicketsOverviewError, refetch: refetchTicketsOverview } = useQuery({
        queryKey: ['tickets-overview'],
        queryFn: () => getTicketsOverview(),
    })

    // eslint-disable-next-line react-hooks/incompatible-library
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
    }, [resetDataTable]);

    return <TicketsView
        setOpenCreateTicketSheet={setOpenCreateTicketSheet}
        // Tickets Overview
        ticketsOverview={ticketsOverview?.data}
        isTicketsOverviewLoading={isTicketsOverviewLoading}
        isTicketsOverviewError={isTicketsOverviewError}
        refetchTicketsOverview={refetchTicketsOverview}
        // Tickets
        paginaton={tickets?.meta}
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