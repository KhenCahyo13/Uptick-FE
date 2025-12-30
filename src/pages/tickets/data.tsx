import { IconCheck, IconDots, IconEye, IconHistory, IconPencil, IconTrash, IconUser, IconX } from "@tabler/icons-react";
import { type ColumnDef } from "@tanstack/react-table"

import { TtTableCell } from "@/components/data-table/cell";
import { Can } from "@/components/permissions/can";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatToLocalDateTime } from "@/lib/datetime";
import { getPriorityBadgeClass, getStatusBadgeClass } from "@/lib/ticket";
import type { User } from "@/types/auth";
import type { Ticket } from "@/types/ticket";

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

export const createTicketsTableColumns = (
    handleMarkAsResolved: (ticketId: string) => void,
    handleMarkAsClosed: (ticketId: string) => void,
    handleOpenHistoriesDialog: (ticketId: string) => void,
    navigateToTicket: (path: string) => void,
    currentUser: User | null,
): ColumnDef<Ticket>[] => [
    {
        accessorKey: 'id',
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
    {
        accessorKey: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
            const ticketId = row.original.id;
            const status = row.original.status_label;
            const creatorId = row.original.created_by;

            return (
                <div className="py-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <IconDots className="text-muted-foreground size-5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <Can permission="tickets.read">
                                <DropdownMenuItem onClick={() => navigateToTicket(`/tickets/${ticketId}`)}>
                                    <IconEye />
                                    Details
                                </DropdownMenuItem>
                            </Can>

                            <Can permission="tickets.read">
                                <DropdownMenuItem onClick={() => handleOpenHistoriesDialog(ticketId)}>
                                    <IconHistory />
                                    Histories
                                </DropdownMenuItem>
                            </Can>

                            {currentUser?.role === 'Admin' && status === 'Open' && (
                                <Can permission="tickets.assign">
                                    <DropdownMenuItem>
                                        <IconUser />
                                        Assign
                                    </DropdownMenuItem>
                                </Can>
                            )}

                            {currentUser?.role === 'Support' && status === 'In Progress' && (
                                <Can permission="tickets.update-status">
                                    <DropdownMenuItem
                                        className="text-green-600"
                                        onClick={() => handleMarkAsResolved(ticketId)}
                                    >
                                        <IconCheck className="text-green-600" />
                                        Mark as Resolved
                                    </DropdownMenuItem>
                                </Can>
                            )}

                            {currentUser?.role === 'Customer' && status === 'Resolved' && (
                                <Can permission="tickets.update-status">
                                    <DropdownMenuItem
                                        className="text-destructive"
                                        onClick={() => handleMarkAsClosed(ticketId)}
                                    >
                                        <IconX className="text-destructive" />
                                        Mark as Closed
                                    </DropdownMenuItem>
                                </Can>
                            )}

                            {(currentUser?.role === 'Customer' || currentUser?.role === 'Admin') && status === 'Open' && currentUser?.id === creatorId && (
                                <>
                                    <Can permission="tickets.update">
                                        <DropdownMenuItem>
                                            <IconPencil />
                                            Update
                                        </DropdownMenuItem>
                                    </Can>
                                    <Can permission="tickets.delete">
                                        <DropdownMenuItem className="text-destructive">
                                            <IconTrash className="text-destructive" />
                                            Delete
                                        </DropdownMenuItem>
                                    </Can>
                                </>
                            )}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            )
        }
    },
];