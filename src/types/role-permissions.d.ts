export interface Role {
    uuid: string;
    name: string;
    created_at: null;
    updated_at: null;
    permissions_count: number;
    permissions?: Permission[];
}

export interface Permission {
    uuid: string;
    name: string;
    created_at: null;
    updated_at: null;
}

export interface RoleOverview {
    total_roles: number;
    total_permissions: number;
}
