import { type FC,memo } from "react";

import { ContentLayout } from "@/components/layout/content-layout";

import TicketCardOverview from "./components/card-overview";
import TicketsDataTable from "./components/data-table";
import TicketHistoriesDialog from "./components/histories-dialog";
import type { TicketsViewProps } from "./types";

const TicketsView: FC<TicketsViewProps> = ({
    setOpenCreateTicketSheet,
    // Tickets Overview
    ticketsOverview,
    isTicketsOverviewLoading,
    isTicketsOverviewError,
    refetchTicketsOverview,
    // Tickets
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
    // Ticket Histories Dialog
    openTicketHistoriesDialog,
    setOpenTicketHistoriesDialog,
    selectedTicketId,
    setSelectedTicketId,
}) => (
    <>
        <ContentLayout>
            {/* Data Overview */}
            <TicketCardOverview
                ticketsOverview={ticketsOverview}
                isTicketsOverviewLoading={isTicketsOverviewLoading}
                isTicketsOverviewError={isTicketsOverviewError}
                refetchTicketsOverview={refetchTicketsOverview}
            />
            {/* Table */}
            <TicketsDataTable
                paginaton={paginaton}
                ticketsTable={ticketsTable}
                tempPriorityFilter={tempPriorityFilter}
                tempStatusFilter={tempStatusFilter}
                isTicketsLoading={isTicketsLoading}
                isTicketsError={isTicketsError}
                setOpenCreateTicketSheet={setOpenCreateTicketSheet}
                setTempPriorityFilter={setTempPriorityFilter}
                setTempStatusFilter={setTempStatusFilter}
                refetchTickets={refetchTickets}
                handleApplyFilters={handleApplyFilters}
                handleResetFilters={handleResetFilters}
            />
        </ContentLayout>
        <TicketHistoriesDialog
            open={openTicketHistoriesDialog}
            onOpenChange={setOpenTicketHistoriesDialog}
            selectedTicketId={selectedTicketId}
        />
    </>
);

export default memo(TicketsView);