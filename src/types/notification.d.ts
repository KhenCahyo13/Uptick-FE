export interface Notification {
    id: string;
    type: string;
    notification_data: NotificationData;
    read_at: string;
    created_at: string;
    updated_at: string;
}

export interface NotificationData {
    title: string;
    message: string;
    action_url: string;
    priority?: number;
}

export interface NotificationMeta {
    unread_count: number;
}
