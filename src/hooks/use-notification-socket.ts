import { useEffect } from 'react'
import { echo } from '@/lib/echo'
import { useQueryClient } from '@tanstack/react-query'

export const useNotificationSocket = (userId?: string) => {
    const queryClient = useQueryClient();

    useEffect(() => {
        if (!userId) return;

        const channel = echo.private(`users.${userId}`);

        channel.listen('.notification.created', (event: any) => {
            console.log('Realtime notification:', event);

            queryClient.setQueryData<Notification[]>(
                ['notifications'],
                (old = []) => [event.payload, ...old]
            );
        });

        return () => {
            channel.stopListening('.notification.created');
            echo.leave(`users.${userId}`);
        };
    }, [userId, queryClient]);
};