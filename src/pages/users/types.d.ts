import type { Table } from "@tanstack/react-table";

import type { ApiPagination } from "@/types/api";
import type { User } from "@/types/auth";

export interface UsersOverview {
    total_users: number;
    total_admins: number;
    total_customers: number;
    total_supports: number;
}

export interface UsersDataTableProps {
    pagination: ApiPagination | undefined;
    usersTable: Table<User>;
    isUsersLoading: boolean;
    isUsersError: boolean;
    refetchUsers: () => void;
}

export interface UsersCardOverviewProps {
    usersOverview: UsersOverview | undefined;
    isUsersOverviewLoading: boolean;
    isUsersOverviewError: boolean;
    refetchUsersOverview: () => void;
}

export interface UserDetailsSheetProps {
    open: boolean;
    onOpenChange: (value: boolean) => void;
    selectedUserUuid: string | null;
}

export interface UserDetailsSheetStateProps {
    openUserDetailsSheet: boolean;
    setOpenUserDetailsSheet: (value: boolean) => void;
    selectedUserUuid: string | null;
    setSelectedUserUuid: (uuid: string | null) => void;
}

export type UsersViewProps = UsersCardOverviewProps & UsersDataTableProps & UserDetailsSheetStateProps;
