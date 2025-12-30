import { authenticatedApi } from '@/lib/axios';
import type { ApiBaseResponse } from '@/types/api';
import type { User } from '@/types/auth';
import type { Notification, NotificationMeta } from '@/types/notification';

export const getNotifications = async (): Promise<
    ApiBaseResponse<Notification[], NotificationMeta, null>
> => {
    const response = await authenticatedApi.get('/me/notifications');

    return response.data;
};

export const getMe = async (): Promise<ApiBaseResponse<User, null, null>> => {
    const response = await authenticatedApi.get('/me');

    return response.data;
};
