import { authenticatedApi } from '@/lib/axios';
import type { ApiBaseResponse, ApiPagination } from '@/types/api';
import type { Permission } from '@/types/role-permissions';

export const getPermissions = async (
    search?: string,
    limit?: number
): Promise<ApiBaseResponse<Permission[], ApiPagination, null>> => {
    const response = await authenticatedApi.get('/permissions', {
        params: {
            search,
            limit,
        },
    });

    return response.data;
};
