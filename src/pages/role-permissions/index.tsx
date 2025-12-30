import { useQuery } from "@tanstack/react-query";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

import { getRoles, getRoleOverview } from "@/api/roles";
import { useDataTableStore } from "@/stores/datatable-store";

import { createRolesTableColumns } from "./data";
import RolePermissionsView from "./view";

const RolePermissions = () => {
    const { search, limit, page, resetDataTable } = useDataTableStore();
    const [debouncedSearch] = useDebounce(search, 300);
    const [openRoleDetailsSheet, setOpenRoleDetailsSheet] = useState(false);
    const [openRoleAssignSheet, setOpenRoleAssignSheet] = useState(false);
    const [selectedRoleUuid, setSelectedRoleUuid] = useState<string | null>(null);

    const { data: roles, isLoading: isRolesLoading, isError: isRolesError, refetch: refetchRoles } = useQuery({
        queryKey: [
            'roles',
            debouncedSearch,
            limit,
            page,
        ],
        queryFn: () => getRoles(
            debouncedSearch,
            limit,
        ),
    });

    const { data: rolesOverview, isLoading: isRolesOverviewLoading, isError: isRolesOverviewError, refetch: refetchRolesOverview } = useQuery({
        queryKey: ['roles-overview'],
        queryFn: () => getRoleOverview(),
    });
    
    const rolesTable = useReactTable({
        data: roles?.data || [],
        columns: createRolesTableColumns(setSelectedRoleUuid, setOpenRoleDetailsSheet, setOpenRoleAssignSheet),
        getCoreRowModel: getCoreRowModel(),
    });

    useEffect(() => {
        resetDataTable();
    }, [resetDataTable]);

    return <RolePermissionsView
        // Roles Overview
        rolesOverview={rolesOverview?.data}
        isRolesOverviewLoading={isRolesOverviewLoading}
        isRolesOverviewError={isRolesOverviewError}
        refetchRolesOverview={refetchRolesOverview}
        // Roles
        pagination={roles?.meta}
        rolesTable={rolesTable}
        isRolesLoading={isRolesLoading}
        isRolesError={isRolesError}
        refetchRoles={refetchRoles}
        // Role Details Sheet
        openRoleDetailsSheet={openRoleDetailsSheet}
        setOpenRoleDetailsSheet={setOpenRoleDetailsSheet}
        selectedRoleUuid={selectedRoleUuid}
        setSelectedRoleUuid={setSelectedRoleUuid}
        // Role Assign Sheet
        openRoleAssignSheet={openRoleAssignSheet}
        setOpenRoleAssignSheet={setOpenRoleAssignSheet}
    />;
};

export default RolePermissions;