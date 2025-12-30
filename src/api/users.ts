import { authenticatedApi } from "@/lib/axios";
import type { ApiBaseResponse, ApiPagination } from "@/types/api";
import type { User } from "@/types/auth";
import type { UsersOverview } from "@/pages/users/types";

export const getUsers = async (
    search?: string,
    limit?: number,
    role?: string,
): Promise<ApiBaseResponse<User[], ApiPagination, null>> => {
    const response = await authenticatedApi.get('/users', {
        params: {
            search,
            limit,
            role,
        }
    });

    return response.data;
}

export const getUserDetails = async (uuid: string): Promise<ApiBaseResponse<User, null, null>> => {
    const response = await authenticatedApi.get(`/users/${uuid}`);

    return response.data;
}

export const getUsersOverview = async (): Promise<ApiBaseResponse<UsersOverview, null, null>> => {
    const response = await authenticatedApi.get('/users/overview');

    return response.data;
}