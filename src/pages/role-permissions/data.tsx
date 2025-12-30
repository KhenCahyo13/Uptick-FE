import { IconDots, IconEye, IconLock } from "@tabler/icons-react";
import { type ColumnDef } from "@tanstack/react-table"

import { TtTableCell } from "@/components/data-table/cell";
import { Can } from "@/components/permissions/can";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatToLocalDateTime } from "@/lib/datetime";
import type { Role } from "@/types/role-permissions";

export const createRolesTableColumns = (
    setSelectedRoleUuid: (uuid: string | null) => void,
    setOpenRoleDetailsSheet: (value: boolean) => void,
    setOpenRoleAssignSheet: (value: boolean) => void,
): ColumnDef<Role>[] => [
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
        accessorKey: 'permissions_count',
        header: 'Permissions Count',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <Badge variant="secondary">{row.original.permissions_count} Permissions</Badge>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'created_at',
        header: 'Created At',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <span>{row.original.created_at ? formatToLocalDateTime(row.original.created_at) : '-'}</span>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'updated_at',
        header: 'Updated At',
        cell: ({ row }) => {
            return (
                <TtTableCell>
                    <span>{row.original.updated_at ? formatToLocalDateTime(row.original.updated_at) : '-'}</span>
                </TtTableCell>
            )
        }
    },
    {
        accessorKey: 'actions',
        header: 'Actions',
        cell: ({ row }) => {
            const handleViewDetails = () => {
                setSelectedRoleUuid(row.original.uuid);
                setOpenRoleDetailsSheet(true);
            };

            const handleAssignPermissions = () => {
                setSelectedRoleUuid(row.original.uuid);
                setOpenRoleAssignSheet(true);
            };

            return (
                <TtTableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger>
                            <IconDots className="size-5 text-muted-foreground" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <Can permission="roles.read">
                                <DropdownMenuItem
                                    className="cursor-pointer gap-2"
                                    onClick={handleViewDetails}
                                >
                                    <IconEye size={18} />
                                    <span>Details</span>
                                </DropdownMenuItem>
                            </Can>
                            <Can permission="roles.update">
                                <DropdownMenuItem
                                    className="cursor-pointer gap-2"
                                    onClick={handleAssignPermissions}
                                >
                                    <IconLock size={18} />
                                    <span>Assign Permissions</span>
                                </DropdownMenuItem>
                            </Can>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TtTableCell>
            )
        }
    }
];
