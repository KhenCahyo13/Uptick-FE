import { authenticatedApi } from "@/lib/axios";
import type { ApiBaseResponse } from "@/types/api";
import type { Notification, NotificationMeta } from "@/types/notification";

export const getNotifications = async (): Promise<ApiBaseResponse<Notification[], NotificationMeta, null>> => {
    const response = await authenticatedApi.get('/me/notifications');

    return response.data;
}