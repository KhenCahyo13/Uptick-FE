import { SelectValue } from "@radix-ui/react-select";
import { type FC,memo } from "react";

import { DataTableBody } from "@/components/data-table/body";
import { DataTableHeader } from "@/components/data-table/header";
import { DataTablePagination } from "@/components/data-table/pagination";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

import { priorityOptions, statusOptions } from "../data";
import type { TicketsDataTableProps } from "../types";

const TicketsDataTable: FC<TicketsDataTableProps> = ({
    paginaton,
    ticketsTable,
    tempPriorityFilter,
    tempStatusFilter,
    isTicketsLoading,
    isTicketsError,
    setOpenCreateTicketSheet,
    setTempPriorityFilter,
    setTempStatusFilter,
    refetchTickets,
    handleApplyFilters,
    handleResetFilters,
}) => (
    <div className="flex flex-col gap-6">
        {/* Header */}
        <DataTableHeader
            title="Tickets Data"
            addPermission="tickets.create"
            onAddClick={() => setOpenCreateTicketSheet(true)}
            filtersContent={
                <>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Field>
                            <FieldLabel>Priority</FieldLabel>
                            <Select
                                value={tempPriorityFilter?.toString() ?? ''}
                                onValueChange={(value) => setTempPriorityFilter(value)}
                            >
                                <SelectTrigger className="w-fit">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {priorityOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value.toString()}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <FieldLabel>Status</FieldLabel>
                            <Select
                                value={tempStatusFilter?.toString() ?? ''}
                                onValueChange={(value) => setTempStatusFilter(value)}
                            >
                                <SelectTrigger className="w-fit">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {statusOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value.toString()}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </Field>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleResetFilters} variant='secondary'>Reset</Button>
                        <Button onClick={handleApplyFilters}>Apply</Button>
                    </DialogFooter>
                </>
            }
        />
        {/* Body */}
        <DataTableBody
            table={ticketsTable}
            isLoading={isTicketsLoading}
            isError={isTicketsError}
            refetchData={refetchTickets}
            fallbackMessage="No tickets data found."
            loaderMessage="Loading tickets data..."
        />
        {/* Footer */}
        {!isTicketsLoading && !isTicketsError && (
            <DataTablePagination
                pagination={paginaton}
            />
        )}
    </div>
);

export default memo(TicketsDataTable);