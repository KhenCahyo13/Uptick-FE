import { getNotifications } from "@/api/me"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useMemo } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { IconBell, IconList, IconTicket } from "@tabler/icons-react";
import { FallbackImage } from "../fallback/image";
import { FallbackAction } from "../fallback/action";
import { Skeleton } from "../ui/skeleton";
import { Badge } from "../ui/badge";
import { getPriorityBadgeClass, getPriorityIconColor, getPriorityLabel } from "@/lib/ticket";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { useComponentsStore } from "@/stores/components";
import { useAuthStore } from "@/stores/auth-store";
import { useNotificationSocket } from "@/hooks/use-notification-socket";
import { markNotificationAsRead } from "@/api/notifications";
import { toast } from "sonner";

const NotificationSkeleton = () => (
    Array.from({ length: 5 }).map((_, index) => ((
        <DropdownMenuItem key={index} asChild>
            <div className="flex gap-x-4 w-92">
                <Skeleton className="size-10" />
                <div className="flex flex-col w-full">
                    <Skeleton className="h-4 mb-2 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                </div>
            </div>
        </DropdownMenuItem>
    )))
)

export const NavNotifications = () => {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const { setOpenNotificationsSheet } = useComponentsStore();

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

    if (user) {
        useNotificationSocket(user.id);
    }

    const slicedNotifications = useMemo(() => {
        if (notifications?.data) {
            return notifications.data.slice(0, 5);
        }
    }, [notifications?.data])

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='outline' size='icon' className="relative">
                    <IconBell />
                    {notifications?.meta && notifications.meta.unread_count > 0 && (
                        <div className="w-3 h-3 rounded-full bg-destructive absolute -top-0.5 right-0"></div>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {isNotificationsLoading ? (
                    <NotificationSkeleton />
                ) : isNotificationsError ? (
                    <DropdownMenuItem className="w-92 h-72 flex items-center justify-center">
                        <FallbackAction
                            imagePath="/assets/fallback/error.svg"
                            imageClassName="w-36 h-36"
                            onAction={refetchNotifications}
                        />
                    </DropdownMenuItem>
                ) : (
                    slicedNotifications && slicedNotifications.length > 0 ? (
                        <div className="flex flex-col gap-y-1">
                            {slicedNotifications.map((notification) => (
                                <DropdownMenuItem
                                    asChild
                                    key={notification.id}
                                    onClick={() => {
                                        navigate({ to: notification.notification_data.action_url })
                                        markAsReadMutation.mutateAsync(notification.id);
                                    }}
                                >
                                    <div className={cn(
                                        'flex gap-x-4 w-92',
                                        !notification.read_at && 'bg-primary/5'
                                    )}>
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
                                </DropdownMenuItem>
                            ))}
                        </div>
                    ) : (
                        <DropdownMenuItem className="w-92 h-72 flex items-center justify-center">
                            <FallbackImage
                                imagePath="/assets/fallback/empty.svg"
                                imageClassName="w-36 h-36"
                                label="No notifications found."
                            />
                        </DropdownMenuItem>
                    )
                )}

                {slicedNotifications && slicedNotifications.length > 0 && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-muted-foreground" onClick={() => setOpenNotificationsSheet(true)}>
                            <IconList className="text-muted-foreground" />
                            See All
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}