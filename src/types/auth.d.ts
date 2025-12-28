export type UserRole = 'Customer' | 'Administrator' | 'Support';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    permissions: string[];
}

export interface AuthToken {
    access_token: string;
    token_type: string;
    expires_in: number;
    refresh_token: string;
    refresh_expires_in: number;
}
