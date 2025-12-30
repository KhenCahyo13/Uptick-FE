import { IconCheck, IconTicket } from "@tabler/icons-react"
import { Button } from "../ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "../ui/sheet"
import { cn } from "@/lib/utils"
import { getPriorityBadgeClass, getPriorityIconColor, getPriorityLabel } from "@/lib/ticket"
import { Badge } from "../ui/badge"
import { useComponentsStore } from "@/stores/components"
import { Skeleton } from "../ui/skeleton"
import { useMutation, useQuery } from "@tanstack/react-query"
import { getNotifications } from "@/api/me"
import { FallbackAction } from "../fallback/action"
import { FallbackImage } from "../fallback/image"
import { useAuthStore } from "@/stores/auth-store"
import { useNotificationSocket } from "@/hooks/use-notification-socket"
import { bulkReadNotifications, markNotificationAsRead } from "@/api/notifications"
import { useNavigate } from "@tanstack/react-router"
import { toast } from "sonner"

const NotificationSkeleton = () => (
    Array.from({ length: 5 }).map((_, index) => ((
        <div key={index} className="flex gap-x-4">
            <Skeleton className="size-10" />
            <div className="flex flex-col w-full">
                <Skeleton className="h-4 mb-2 w-3/4" />
                <Skeleton className="h-4 w-full" />
            </div>
        </div>
    )))
)

export const NotificationsSheet = () => {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { openNotificationsSheet, setOpenNotificationsSheet } = useComponentsStore();

    const { data: notifications, isLoading: isNotificationsLoading, isError: isNotificationsError, refetch: refetchNotifications } = useQuery({
        queryKey: ['notifications'],
        queryFn: () => getNotifications(),
    });

    const markAsReadMutation = useMutation({
        mutationFn: (notificationId: string) => markNotificationAsRead(notificationId),
        onSuccess: () => {
            refetchNotifications();
        }
    });

    const bulkReadMutation = useMutation({
        mutationFn: () => bulkReadNotifications(),
        onSuccess: () => {
            toast.success("All notifications marked as read");
            refetchNotifications();
        }
    });

    useNotificationSocket(user?.id);


    return (
        <Sheet open={openNotificationsSheet} onOpenChange={setOpenNotificationsSheet}>
            <SheetContent className="w-full md:w-sm gap-2">
                <SheetHeader>
                    <SheetTitle>Notifications</SheetTitle>
                    <SheetDescription>View your recent notifications here.</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-y-2 overflow-y-scroll">
                    {isNotificationsLoading ? (
                        <NotificationSkeleton />
                    ) : isNotificationsError ? (
                        <FallbackAction
                            imagePath="/assets/fallback/error.svg"
                            onAction={refetchNotifications}
                        />
                    ) : (
                        notifications?.data && notifications.data.length > 0 ? (
                            notifications.data.map((notification) => (
                                <div
                                    key={notification.id}
                                    className={cn(
                                        'flex gap-x-4 hover:bg-accent transition ease-in-out duration-300 px-4 py-2',
                                        !notification.read_at && 'bg-primary/5'
                                    )}
                                    onClick={() => {
                                        navigate({ to: notification.notification_data.action_url });
                                        markAsReadMutation.mutateAsync(notification.id);
                                    }}
                                >
                                    <div className={cn(
                                        'size-10 rounded-md flex items-center justify-center',
                                        getPriorityBadgeClass(notification.notification_data.priority as number)
                                    )}>
                                        <IconTicket className={cn(
                                            'size-5',
                                            getPriorityIconColor(notification.notification_data.priority as number)
                                        )} />
                                    </div>
                                    <div className="flex flex-col w-full">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-sm">{notification.notification_data.title}</p>
                                            {notification.notification_data.priority && (
                                                <Badge className={getPriorityBadgeClass(notification.notification_data.priority as number)}>{getPriorityLabel(notification.notification_data.priority as number)}</Badge>
                                            )}
                                        </div>
                                        <p className="text-sm text-muted-foreground">{notification.notification_data.message}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-sm">
                                <FallbackImage
                                    imagePath="/assets/fallback/empty.svg"
                                    label="No notifications found."
                                />
                            </div>
                        )
                    )}
                </div>
                {notifications?.data && notifications.data.length > 0 && (
                    <SheetFooter>
                        <Button onClick={() => bulkReadMutation.mutateAsync()}>
                            <IconCheck />
                            Mark All as Read
                        </Button>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet >
    )
}