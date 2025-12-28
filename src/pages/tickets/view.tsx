import { memo, type FC } from "react";
import TicketCardOverview from "./components/card-overview";
import TicketsDataTable from "./components/data-table";
import type { TicketsViewProps } from "./types";
import { ContentLayout } from "@/components/layout/content-layout";

const TicketsView: FC<TicketsViewProps> = ({
    paginaton,
    ticketsTable,
    tempPriorityFilter,
    tempStatusFilter,
    isTicketsLoading,
    isTicketsError,
    setTempPriorityFilter,
    setTempStatusFilter,
    refetchTickets,
    handleApplyFilters,
    handleResetFilters,
}) => (
    <ContentLayout>
        {/* Data Overview */}
        <TicketCardOverview />
        {/* Table */}
        <TicketsDataTable
            paginaton={paginaton}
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
        />
    </ContentLayout>
);

export default memo(TicketsView);