import { type FC, memo } from "react";

import { ContentLayout } from "@/components/layout/content-layout";

import RolePermissionsCardOverview from "./components/card-overview";
import RolePermissionsDataTable from "./components/data-table";
import { RoleDetailsSheet } from "./components/details-sheet";
import type { RolePermissionsViewProps } from "./types";
import RoleAssignPermissionsSheet from "./components/assign-sheet";

const RolePermissionsView: FC<RolePermissionsViewProps> = ({
    // Roles Overview
    rolesOverview,
    isRolesOverviewLoading,
    isRolesOverviewError,
    refetchRolesOverview,
    // Roles
    pagination,
    rolesTable,
    isRolesLoading,
    isRolesError,
    refetchRoles,
    // Role Details Sheet
    openRoleDetailsSheet,
    setOpenRoleDetailsSheet,
    selectedRoleUuid,
    setSelectedRoleUuid,
    // Role Assign Sheet
    openRoleAssignSheet,
    setOpenRoleAssignSheet,
}) => (
    <>
        <ContentLayout>
            {/* Data Overview */}
            <RolePermissionsCardOverview
                rolesOverview={rolesOverview}
                isRolesOverviewLoading={isRolesOverviewLoading}
                isRolesOverviewError={isRolesOverviewError}
                refetchRolesOverview={refetchRolesOverview}
            />
            {/* Table */}
            <RolePermissionsDataTable
                pagination={pagination}
                rolesTable={rolesTable}
                isRolesLoading={isRolesLoading}
                isRolesError={isRolesError}
                refetchRoles={refetchRoles}
            />
        </ContentLayout>
        {/* Role Details Sheet */}
        <RoleDetailsSheet
            open={openRoleDetailsSheet}
            onOpenChange={setOpenRoleDetailsSheet}
            selectedRoleUuid={selectedRoleUuid}
        />
        {/* Role Assign Sheet */}
        <RoleAssignPermissionsSheet
            open={openRoleAssignSheet}
            onOpenChange={setOpenRoleAssignSheet}
            selectedRoleUuid={selectedRoleUuid}
        />
    </>
);

export default memo(RolePermissionsView);