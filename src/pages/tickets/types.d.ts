import type { Table } from "@tanstack/react-table";

import type { ApiPagination } from "@/types/api";
import type { Ticket, TicketOverview } from "@/types/ticket";

export interface TicketsDataTableProps {
    paginaton: ApiPagination | undefined;
    ticketsTable: Table<Ticket>;
    tempPriorityFilter: string | null;
    tempStatusFilter: string | null;
    isTicketsLoading: boolean;
    isTicketsError: boolean;
    setOpenCreateTicketSheet: (value: boolean) => void;
    setTempPriorityFilter: (value: string | null) => void;
    setTempStatusFilter: (value: string | null) => void;
    refetchTickets: () => void;
    handleApplyFilters: () => void;
    handleResetFilters: () => void;
}

export interface TicketCardOverviewProps {
    ticketsOverview: TicketOverview | undefined;
    isTicketsOverviewLoading: boolean;
    isTicketsOverviewError: boolean;
    refetchTicketsOverview: () => void;
}

export interface TicketHistoriesDialogProps {
    open: boolean;
    onOpenChange: (value: boolean) => void;
    selectedTicketId: string | null;
}

export interface TicketHistoriesDialogStateProps {
    openTicketHistoriesDialog: boolean;
    setOpenTicketHistoriesDialog: (value: boolean) => void;
    selectedTicketId: string | null;
    setSelectedTicketId: (id: string | null) => void;
}

export type TicketsViewProps = TicketCardOverviewProps & TicketsDataTableProps & TicketHistoriesDialogStateProps;