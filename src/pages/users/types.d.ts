import type { Table } from "@tanstack/react-table";
import z from "zod";

import type { ApiPagination } from "@/types/api";
import type { User } from "@/types/auth";

import type { createUserFormSchema, updateUserFormSchema } from "./schema";

export type CreateUserFormValues = z.infer<typeof createUserFormSchema>;
export type UpdateUserFormValues = z.infer<typeof updateUserFormSchema>;

export interface UsersOverview {
    total_users: number;
    total_admins: number;
    total_customers: number;
    total_support: number;
}

export interface UsersDataTableProps {
    pagination: ApiPagination | undefined;
    usersTable: Table<User>;
    isUsersLoading: boolean;
    isUsersError: boolean;
    refetchUsers: () => void;
    onAddClick?: () => void;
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

export interface UserCreateUpdateSheetProps {
    open: boolean;
    onOpenChange: (value: boolean) => void;
    selectedUserUuid: string | null;
    mode: 'create' | 'update';
}

export interface UserCreateUpdateSheetStateProps {
    openUserCreateUpdateSheet: boolean;
    setOpenUserCreateUpdateSheet: (value: boolean) => void;
    selectedUserUuid: string | null;
    setSelectedUserUuid: (uuid: string | null) => void;
    userSheetMode: 'create' | 'update';
    setUserSheetMode: (mode: 'create' | 'update') => void;
}

// View props tidak termasuk onAddClick karena itu internal handler di view
export type UsersViewProps = Omit<UsersDataTableProps, 'onAddClick'> & UsersCardOverviewProps & UserDetailsSheetStateProps & UserCreateUpdateSheetStateProps;
