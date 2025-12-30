import { type FC, memo } from "react";

import { ContentLayout } from "@/components/layout/content-layout";

import UsersCardOverview from "./components/card-overview";
import UsersDataTable from "./components/data-table";
import { UserDetailsSheet } from "./components/details-sheet";
import type { UsersViewProps } from "./types";

const UsersView: FC<UsersViewProps> = ({
    // Users Overview
    usersOverview,
    isUsersOverviewLoading,
    isUsersOverviewError,
    refetchUsersOverview,
    // Users
    pagination,
    usersTable,
    isUsersLoading,
    isUsersError,
    refetchUsers,
    // User Details Sheet
    openUserDetailsSheet,
    setOpenUserDetailsSheet,
    selectedUserUuid,
    setSelectedUserUuid,
}) => (
    <>
        <ContentLayout>
            {/* Data Overview */}
            <UsersCardOverview
                usersOverview={usersOverview}
                isUsersOverviewLoading={isUsersOverviewLoading}
                isUsersOverviewError={isUsersOverviewError}
                refetchUsersOverview={refetchUsersOverview}
            />
            {/* Table */}
            <UsersDataTable
                pagination={pagination}
                usersTable={usersTable}
                isUsersLoading={isUsersLoading}
                isUsersError={isUsersError}
                refetchUsers={refetchUsers}
            />
        </ContentLayout>
        {/* User Details Sheet */}
        <UserDetailsSheet
            open={openUserDetailsSheet}
            onOpenChange={setOpenUserDetailsSheet}
            selectedUserUuid={selectedUserUuid}
        />
    </>
);

export default memo(UsersView);