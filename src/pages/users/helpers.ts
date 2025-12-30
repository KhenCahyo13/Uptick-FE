import type { UserRole } from "@/types/auth";

export const getRoleBadgeClass = (role: UserRole) => {
    switch (role) {
        case 'Admin':
            return 'bg-red-100 text-red-800';
        case 'Support':
            return 'bg-blue-100 text-blue-800';
        case 'Customer':
            return 'bg-purple-100 text-purple-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};
