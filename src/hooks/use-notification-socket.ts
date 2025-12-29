import { useEffect } from 'react'
import { echo } from '@/lib/echo'
import { useQueryClient } from '@tanstack/react-query'

export const useNotificationSocket = (userId: string) => {
    const queryClient = useQueryClient()

    useEffect(() => {
        const channel = echo.private(`users.${userId}`)

        channel.listen('.notification.created', (event: any) => {
            console.log('Realtime notification:', event)

            queryClient.setQueryData(['notifications'], (old: Notification[]) => {
                if (!old) return [event.payload]

                return [event.payload, ...old]
            })
        })

        return () => {
            echo.leave(`private-users.${userId}`)
        }
    }, [userId, queryClient])
}
