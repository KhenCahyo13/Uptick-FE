import type { Table } from "@tanstack/react-table";

import type { ApiPagination } from "@/types/api";
import type { Role, RoleOverview } from "@/types/role-permissions";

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

export type RolePermissionsViewProps = RolePermissionsCardOverviewProps & RolePermissionsDataTableProps;
