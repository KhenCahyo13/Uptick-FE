import { type FC, memo } from "react";

import { DataTableBody } from "@/components/data-table/body";
import { DataTableHeader } from "@/components/data-table/header";
import { DataTablePagination } from "@/components/data-table/pagination";

import type { UsersDataTableProps } from "../types";

const UsersDataTable: FC<UsersDataTableProps> = ({
    pagination,
    usersTable,
    isUsersLoading,
    isUsersError,
    refetchUsers,
    onAddClick,
}) => (
    <div className="flex flex-col gap-6">
        {/* Header */}
        <DataTableHeader
            title="Users Data"
            addPermission="users.create"
            onAddClick={onAddClick}
        />
        {/* Body */}
        <DataTableBody
            table={usersTable}
            isLoading={isUsersLoading}
            isError={isUsersError}
            refetchData={refetchUsers}
            fallbackMessage="No users data found."
            loaderMessage="Loading users data..."
        />
        {/* Footer */}
        {!isUsersLoading && !isUsersError && (
            <DataTablePagination
                pagination={pagination}
            />
        )}
    </div>
);

export default memo(UsersDataTable);
