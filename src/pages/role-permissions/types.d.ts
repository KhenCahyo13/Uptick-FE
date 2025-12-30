import type { Table } from "@tanstack/react-table";
import z from "zod";

import type { ApiPagination } from "@/types/api";
import type { Role, RoleOverview } from "@/types/role-permissions";

import type { assignPermissionsFormSchema } from "./schema";

export type AssignPermissionsFormValues = z.infer<typeof assignPermissionsFormSchema>;

export interface RolePermissionsDataTableProps {
    pagination: ApiPagination | undefined;
    rolesTable: Table<Role>;
    isRolesLoading: boolean;
    isRolesError: boolean;
    refetchRoles: () => void;
}

export interface RolePermissionsCardOverviewProps {
    rolesOverview: RoleOverview | undefined;
    isRolesOverviewLoading: boolean;
    isRolesOverviewError: boolean;
    refetchRolesOverview: () => void;
}

export interface RoleDetailsSheetProps {
    open: boolean;
    onOpenChange: (value: boolean) => void;
    selectedRoleUuid: string | null;
}

export interface RoleAssignPermissionsSheetProps {
    open: boolean;
    onOpenChange: (value: boolean) => void;
    selectedRoleUuid: string | null;
}

export interface RoleDetailsSheetStateProps {
    openRoleDetailsSheet: boolean;
    setOpenRoleDetailsSheet: (value: boolean) => void;
    selectedRoleUuid: string | null;
}

export interface RoleAssignSheetStateProps {
    openRoleAssignSheet: boolean;
    setOpenRoleAssignSheet: (value: boolean) => void;
    selectedRoleUuid: string | null;
}

export type RolePermissionsViewProps = RolePermissionsCardOverviewProps & RolePermissionsDataTableProps & RoleDetailsSheetStateProps & RoleAssignSheetStateProps;