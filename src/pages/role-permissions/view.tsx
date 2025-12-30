import { type FC, memo } from "react";

import { ContentLayout } from "@/components/layout/content-layout";

import RolePermissionsCardOverview from "./components/card-overview";
import RolePermissionsDataTable from "./components/data-table";
import type { RolePermissionsViewProps } from "./types";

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
}) => (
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
);

export default memo(RolePermissionsView);