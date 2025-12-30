import { type FC, memo } from "react";

import { ContentLayout } from "@/components/layout/content-layout";

import UsersCardOverview from "./components/card-overview";
import UsersDataTable from "./components/data-table";
import { UserDetailsSheet } from "./components/details-sheet";
import UserCreateUpdateSheet from "./components/create-update-sheet";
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
    // User Create Update Sheet
    openUserCreateUpdateSheet,
    setOpenUserCreateUpdateSheet,
    userSheetMode,
    setUserSheetMode,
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
                onAddClick={() => {
                    setSelectedUserUuid(null);
                    setUserSheetMode('create');
                    setOpenUserCreateUpdateSheet(true);
                }}
            />
        </ContentLayout>
        {/* User Details Sheet */}
        <UserDetailsSheet
            open={openUserDetailsSheet}
            onOpenChange={setOpenUserDetailsSheet}
            selectedUserUuid={selectedUserUuid}
        />
        {/* User Create Update Sheet */}
        <UserCreateUpdateSheet
            open={openUserCreateUpdateSheet}
            onOpenChange={setOpenUserCreateUpdateSheet}
            selectedUserUuid={selectedUserUuid}
            mode={userSheetMode}
        />
    </>
);

export default memo(UsersView);