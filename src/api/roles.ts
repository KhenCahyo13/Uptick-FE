import { authenticatedApi } from "@/lib/axios"
import type { ApiBaseResponse, ApiPagination } from "@/types/api";
import type { Role, RoleOverview } from "@/types/role-permissions";

export const getRoles = async (
    search?: string,
    limit?: number,
): Promise<ApiBaseResponse<Role[], ApiPagination, null>> => {
    const response = await authenticatedApi.get('/roles', {
        params: {
            search,
            limit,
        }
    });

    return response.data;
}

export const getRoleDetails = async (uuid: string) => {
    const response = await authenticatedApi.get(`/roles/${uuid}`);

    return response.data;
}

export const getRoleOverview = async (): Promise<ApiBaseResponse<RoleOverview, null, null>> => {
    const response = await authenticatedApi.get('/roles/overview');

    return response.data;
}