import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useDebounce } from "use-debounce";

import { getTickets, getTicketsOverview, markTicketAsClosed, markTicketAsResolved } from "@/api/tickets";
import { useAuthStore } from "@/stores/auth-store";
import { useComponentsStore } from "@/stores/components";
import { useDataTableStore } from "@/stores/datatable-store";

import { createTicketsTableColumns } from "./data";
import TicketsView from "./view";

const Tickets = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [tempPriorityFilter, setTempPriorityFilter] = useState<string | null>(null);
    const [tempStatusFilter, setTempStatusFilter] = useState<string | null>(null);
    const [openTicketHistoriesDialog, setOpenTicketHistoriesDialog] = useState(false);
    const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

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

    const markAsResolvedMutation = useMutation({
        mutationFn: (ticketId: string) => markTicketAsResolved(ticketId),
    });

    const markAsClosedMutation = useMutation({
        mutationFn: (ticketId: string) => markTicketAsClosed(ticketId),
    });

    const handleMarkAsResolved = useCallback((ticketId: string) => {
        toast.warning("Mark this ticket as resolved?", {
            action: {
                label: "Mark",
                onClick: () => {
                    if (markAsResolvedMutation.isPending) return;

                    markAsResolvedMutation.mutate(ticketId, {
                        onSuccess: (data) => {
                            if (data.success) {
                                queryClient.invalidateQueries({ queryKey: ['tickets'] });
                                queryClient.invalidateQueries({ queryKey: ['tickets-overview'] });
                                queryClient.invalidateQueries({ queryKey: ['ticket-details', ticketId] });
                                toast.success(data.message);
                            } else {
                                toast.error(data.message);
                            }
                        },
                        onError: () => {
                            toast.error("Failed to mark ticket as resolved. Please try again.");
                        }
                    });
                }
            }
        });
    }, [markAsResolvedMutation, queryClient]);

    const handleMarkAsClosed = useCallback((ticketId: string) => {
        toast.warning("Mark this ticket as closed?", {
            action: {
                label: "Mark",
                onClick: () => {
                    if (markAsClosedMutation.isPending) return;

                    markAsClosedMutation.mutate(ticketId, {
                        onSuccess: (data) => {
                            if (data.success) {
                                queryClient.invalidateQueries({ queryKey: ['tickets'] });
                                queryClient.invalidateQueries({ queryKey: ['tickets-overview'] });
                                queryClient.invalidateQueries({ queryKey: ['ticket-details', ticketId] });
                                toast.success(data.message);
                            } else {
                                toast.error(data.message);
                            }
                        },
                        onError: () => {
                            toast.error("Failed to mark ticket as closed. Please try again.");
                        }
                    });
                }
            }
        });
    }, [markAsClosedMutation, queryClient]);

    const handleOpenHistoriesDialog = useCallback((ticketId: string) => {
        setSelectedTicketId(ticketId);
        setOpenTicketHistoriesDialog(true);
    }, [setOpenTicketHistoriesDialog, setSelectedTicketId]);

    const handleHistoriesDialogOpenChange = useCallback((value: boolean) => {
        setOpenTicketHistoriesDialog(value);
        if (!value) {
            setSelectedTicketId(null);
        }
    }, [setOpenTicketHistoriesDialog, setSelectedTicketId]);
    
    const ticketsTable = useReactTable({
        data: tickets?.data || [],
        columns: createTicketsTableColumns(
            handleMarkAsResolved,
            handleMarkAsClosed,
            handleOpenHistoriesDialog,
            (path) => navigate({ to: path }),
            user,
        ),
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
        // Ticket Histories Dialog
        openTicketHistoriesDialog={openTicketHistoriesDialog}
        setOpenTicketHistoriesDialog={handleHistoriesDialogOpenChange}
        selectedTicketId={selectedTicketId}
    />;
};

export default Tickets;