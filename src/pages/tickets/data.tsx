import { type ColumnDef } from "@tanstack/react-table"

import { TtTableCell } from "@/components/data-table/cell";
import { Badge } from "@/components/ui/badge";
import { formatToLocalDateTime } from "@/lib/datetime";
import type { Ticket } from "@/types/ticket";

import { getPriorityBadgeClass, getStatusBadgeClass } from "./helper";

export const tabItems = [
    {
        label: 'Open',
        value: 'open',
    },
    {
        label: 'In Progress',
        value: 'in-progress',
    },
    {
        label: 'Resolved',
        value: 'resolved',
    },
    {
        label: 'Closed',
        value: 'closed',
    },
];

export const priorityOptions = [
    { label: 'Low', value: '1' },
    { label: 'Medium', value: '2' },
    { label: 'High', value: '3' },
    { label: 'Urgent', value: '4' },
];

export const statusOptions = [
    { label: 'Open', value: '1' },
    { label: 'In Progress', value: '2' },
    { label: 'Resolved', value: '3' },
    { label: 'Closed', value: '4' },
];

export const ticketsTableColumns: ColumnDef<Ticket>[] = [
    {
        accessorKey: '#',
        header: '#',
        cell: ({ row }) => {
            return (
                <div className="py-2">
                    <span>{row.index + 1}</span>
                </div>
            )
        }
    },
    {
        accessorKey: 'code',
        header: 'Code',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <span>{row.original.code}</span>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'title',
        header: 'Title',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <span>{row.original.title.slice(0, 40)}...</span>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'priority_label',
        header: 'Priority',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <Badge className={getPriorityBadgeClass(row.original.priority_label)}>{row.original.priority_label}</Badge>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'status_label',
        header: 'Status',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <Badge className={getStatusBadgeClass(row.original.status_label)}>{row.original.status_label}</Badge>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'assignee.name',
        header: 'Assigned To',
        cell: ({ row }) => {
            return (
                <div className="py-2">
                    <span>{row.original.assignee?.name || '-'}</span>
                </div>
            )
        }
    },
    {
        accessorKey: 'created_at',
        header: 'Created At',
        cell: ({ row }) => {
            return (
                <div className="py-2">
                    <span>{formatToLocalDateTime(row.original.created_at)}</span>
                </div>
            )
        }
    },
];