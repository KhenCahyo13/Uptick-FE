import { useQuery } from "@tanstack/react-query";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

import { getUsers, getUsersOverview } from "@/api/users";
import { useDataTableStore } from "@/stores/datatable-store";

import { createUsersTableColumns } from "./data";
import UsersView from "./view";

const Users = () => {
    const { search, limit, page, resetDataTable } = useDataTableStore();
    const [debouncedSearch] = useDebounce(search, 300);
    const [openUserDetailsSheet, setOpenUserDetailsSheet] = useState(false);
    const [openUserCreateUpdateSheet, setOpenUserCreateUpdateSheet] = useState(false);
    const [selectedUserUuid, setSelectedUserUuid] = useState<string | null>(null);
    const [userSheetMode, setUserSheetMode] = useState<'create' | 'update'>('create');

    const { data: users, isLoading: isUsersLoading, isError: isUsersError, refetch: refetchUsers } = useQuery({
        queryKey: [
            'users',
            debouncedSearch,
            limit,
            page,
        ],
        queryFn: () => getUsers(
            debouncedSearch,
            limit,
        ),
    });

    const { data: usersOverview, isLoading: isUsersOverviewLoading, isError: isUsersOverviewError, refetch: refetchUsersOverview } = useQuery({
        queryKey: ['users-overview'],
        queryFn: () => getUsersOverview(),
    });
    
    const usersTable = useReactTable({
        data: users?.data || [],
        columns: createUsersTableColumns(
            setSelectedUserUuid, 
            setOpenUserDetailsSheet, 
            setOpenUserCreateUpdateSheet,
            setUserSheetMode
        ),
        getCoreRowModel: getCoreRowModel(),
    });

    useEffect(() => {
        resetDataTable();
    }, [resetDataTable]);

    return <UsersView
        // Users Overview
        usersOverview={usersOverview?.data}
        isUsersOverviewLoading={isUsersOverviewLoading}
        isUsersOverviewError={isUsersOverviewError}
        refetchUsersOverview={refetchUsersOverview}
        // Users
        pagination={users?.meta}
        usersTable={usersTable}
        isUsersLoading={isUsersLoading}
        isUsersError={isUsersError}
        refetchUsers={refetchUsers}
        // User Details Sheet
        openUserDetailsSheet={openUserDetailsSheet}
        setOpenUserDetailsSheet={setOpenUserDetailsSheet}
        selectedUserUuid={selectedUserUuid}
        setSelectedUserUuid={setSelectedUserUuid}
        // User Create Update Sheet
        openUserCreateUpdateSheet={openUserCreateUpdateSheet}
        setOpenUserCreateUpdateSheet={setOpenUserCreateUpdateSheet}
        userSheetMode={userSheetMode}
        setUserSheetMode={setUserSheetMode}
    />;
};

export default Users;