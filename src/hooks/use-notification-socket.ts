import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { echo } from '@/lib/echo';
import type { ApiBaseResponse } from '@/types/api';
import type { Notification, NotificationMeta } from '@/types/notification';

type NotificationCreatedEvent = {
    payload: Notification;
};

export const useNotificationSocket = (userId?: string) => {
    const queryClient = useQueryClient();

    useEffect(() => {
        if (!userId) return;

        const channel = echo.private(`users.${userId}`);

        channel.listen(
            '.notification.created',
            (event: NotificationCreatedEvent) => {
                console.log('Realtime notification:', event);

                queryClient.setQueryData<
                    ApiBaseResponse<Notification[], NotificationMeta, null>
                >(['notifications'], (old) => {
                    if (!old) return old;

                    return {
                        ...old,
                        data: [event.payload, ...old.data],
                    };
                });
            }
        );

        return () => {
            channel.stopListening('.notification.created');
            echo.leave(`users.${userId}`);
        };
    }, [userId, queryClient]);
};
