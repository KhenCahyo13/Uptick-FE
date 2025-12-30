import { type FC, memo } from "react";

import { DataTableBody } from "@/components/data-table/body";
import { DataTableHeader } from "@/components/data-table/header";
import { DataTablePagination } from "@/components/data-table/pagination";

import type { RolePermissionsDataTableProps } from "../types";

const RolePermissionsDataTable: FC<RolePermissionsDataTableProps> = ({
    pagination,
    rolesTable,
    isRolesLoading,
    isRolesError,
    refetchRoles,
}) => (
    <div className="flex flex-col gap-6">
        {/* Header */}
        <DataTableHeader
            title="Roles & Permissions Data"
            addPermission="roles.create"
        />
        {/* Body */}
        <DataTableBody
            table={rolesTable}
            isLoading={isRolesLoading}
            isError={isRolesError}
            refetchData={refetchRoles}
            fallbackMessage="No roles data found."
            loaderMessage="Loading roles data..."
        />
        {/* Footer */}
        {!isRolesLoading && !isRolesError && (
            <DataTablePagination
                pagination={pagination}
            />
        )}
    </div>
);

export default memo(RolePermissionsDataTable);
