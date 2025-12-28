import type { ApiPagination } from "@/types/api";
import type { Ticket } from "@/types/ticket";
import type { Table } from "@tanstack/react-table";

export interface TicketsViewProps extends TicketsDataTableProps {}

export interface TicketsDataTableProps {
    paginaton: ApiPagination;
    ticketsTable: Table<Ticket>;
    tempPriorityFilter: string | null;
    tempStatusFilter: string | null;
    isTicketsLoading: boolean;
    isTicketsError: boolean;
    setTempPriorityFilter: (value: string | null) => void;
    setTempStatusFilter: (value: string | null) => void;
    refetchTickets: () => void;
    handleApplyFilters: () => void;
    handleResetFilters: () => void;
}