import { authenticatedApi, publicApi } from '@/lib/axios';
import type { LoginFormValues } from '@/pages/login/types';
import type { ApiBaseResponse } from '@/types/api';
import type { AuthToken, User } from '@/types/auth';

export const login = async (
    payload: LoginFormValues
): Promise<ApiBaseResponse<User, AuthToken, null>> => {
    const response = await publicApi.post('/auth/login', payload);
    return response.data;
};

export const logout = async (): Promise<ApiBaseResponse<null, null, null>> => {
    const response = await authenticatedApi.post('/auth/logout');
    return response.data;
};
