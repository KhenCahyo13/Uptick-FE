import { authenticatedApi } from '@/lib/axios';
import type { ApiBaseResponse } from '@/types/api';

export const markNotificationAsRead = async (
    notificationId: string
): Promise<ApiBaseResponse<null, null, null>> => {
    const response = await authenticatedApi.patch(
        `/notifications/${notificationId}/mark-as-read`
    );

    return response.data;
};

export const bulkReadNotifications = async (): Promise<
    ApiBaseResponse<null, null, null>
> => {
    const response = await authenticatedApi.patch('/notifications/bulk-read');

    return response.data;
};
