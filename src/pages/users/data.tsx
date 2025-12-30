import { IconDots, IconEdit, IconEye, IconTrash } from "@tabler/icons-react";
import { type ColumnDef } from "@tanstack/react-table"

import { TtTableCell } from "@/components/data-table/cell";
import { Can } from "@/components/permissions/can";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { User } from "@/types/auth";

import { getRoleBadgeClass } from "./helpers";

export const createUsersTableColumns = (
    setSelectedUserUuid: (uuid: string | null) => void,
    setOpenUserDetailsSheet: (value: boolean) => void,
    setOpenUserCreateUpdateSheet: (value: boolean) => void,
    setUserSheetMode: (mode: 'create' | 'update') => void,
    handleDeleteUser: (uuid: string) => void,
): ColumnDef<User>[] => [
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
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <span>{row.original.name}</span>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'email',
        header: 'Email',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <span>{row.original.email}</span>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'role',
        header: 'Role',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <Badge className={getRoleBadgeClass(row.original.role)}>
                        {row.original.role}
                    </Badge>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
            const handleViewDetails = () => {
                setSelectedUserUuid(row.original.id);
                setOpenUserDetailsSheet(true);
            };

            const handleEdit = () => {
                setSelectedUserUuid(row.original.id);
                setUserSheetMode('update');
                setOpenUserCreateUpdateSheet(true);
            };

            const handleDelete = () => {
                handleDeleteUser(row.original.id);
            };

            return (
                <TtTableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <IconDots className="size-5 text-muted-foreground" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <Can permission="users.read">
                                <DropdownMenuItem
                                    className="cursor-pointer gap-2"
                                    onClick={handleViewDetails}
                                >
                                    <IconEye size={18} />
                                    <span>Details</span>
                                </DropdownMenuItem>
                            </Can>
                            <Can permission="users.update">
                                <DropdownMenuItem
                                    className="cursor-pointer gap-2"
                                    onClick={handleEdit}
                                >
                                    <IconEdit size={18} />
                                    <span>Edit</span>
                                </DropdownMenuItem>
                            </Can>
                            <Can permission="users.delete">
                                <DropdownMenuItem
                                    className="cursor-pointer gap-2 text-destructive"
                                    onClick={handleDelete}
                                >
                                    <IconTrash size={18} />
                                    <span>Delete</span>
                                </DropdownMenuItem>
                            </Can>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TtTableCell>
            )
        }
    }
];
