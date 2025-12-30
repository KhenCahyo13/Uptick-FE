import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useDebounce } from "use-debounce";

import { deleteUser, getUsers, getUsersOverview } from "@/api/users";
import { useDataTableStore } from "@/stores/datatable-store";

import { createUsersTableColumns } from "./data";
import UsersView from "./view";

const Users = () => {
    const queryClient = useQueryClient();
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

    const deleteMutation = useMutation({
        mutationFn: (uuid: string) => deleteUser(uuid),
    });

    const handleDeleteUser = (uuid: string) => {
        toast.warning("Delete this user?", {
            action: {
                label: "Delete",
                onClick: () => {
                    if (deleteMutation.isPending) return;

                    deleteMutation.mutate(uuid, {
                        onSuccess: (data) => {
                            if (data.success) {
                                queryClient.invalidateQueries({ queryKey: ['users'] });
                                queryClient.invalidateQueries({ queryKey: ['users-overview'] });
                                queryClient.invalidateQueries({ queryKey: ['user-details', uuid] });
                                if (selectedUserUuid === uuid) {
                                    setSelectedUserUuid(null);
                                    setOpenUserDetailsSheet(false);
                                }
                                toast.success(data.message);
                            } else {
                                toast.error(data.message);
                            }
                        },
                        onError: () => {
                            toast.error("Failed to delete user. Please try again.");
                        }
                    });
                }
            }
        });
    };
    
    const usersTable = useReactTable({
        data: users?.data || [],
        columns: createUsersTableColumns(
            setSelectedUserUuid, 
            setOpenUserDetailsSheet, 
            setOpenUserCreateUpdateSheet,
            setUserSheetMode,
            handleDeleteUser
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