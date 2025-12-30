import { authenticatedApi } from '@/lib/axios';
import type {
    CreateUserFormValues,
    UpdateUserFormValues,
    UsersOverview,
} from '@/pages/users/types';
import type { ApiBaseResponse, ApiPagination } from '@/types/api';
import type { User } from '@/types/auth';

export const getUsers = async (
    search?: string,
    limit?: number,
    role?: string
): Promise<ApiBaseResponse<User[], ApiPagination, null>> => {
    const response = await authenticatedApi.get('/users', {
        params: {
            search,
            limit,
            role,
        },
    });

    return response.data;
};

export const getUserDetails = async (
    uuid: string
): Promise<ApiBaseResponse<User, null, null>> => {
    const response = await authenticatedApi.get(`/users/${uuid}`);

    return response.data;
};

export const getUsersOverview = async (): Promise<
    ApiBaseResponse<UsersOverview, null, null>
> => {
    const response = await authenticatedApi.get('/users/overview');

    return response.data;
};

export const createUser = async (
    payload: CreateUserFormValues
): Promise<ApiBaseResponse<User, null, null>> => {
    const response = await authenticatedApi.post('/users', payload);

    return response.data;
};

export const updateUser = async (
    uuid: string,
    payload: UpdateUserFormValues
): Promise<ApiBaseResponse<User, null, null>> => {
    const response = await authenticatedApi.patch(`/users/${uuid}`, payload);

    return response.data;
};

export const deleteUser = async (
    uuid: string
): Promise<ApiBaseResponse<null, null, null>> => {
    const response = await authenticatedApi.delete(`/users/${uuid}`);

    return response.data;
};
