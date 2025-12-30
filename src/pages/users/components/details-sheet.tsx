import { IconShield } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { type FC } from "react";

import { getUserDetails } from "@/api/users";
import { FallbackAction } from "@/components/fallback/action";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

import { getRoleBadgeClass } from "../helpers";
import type { UserDetailsSheetProps } from "../types";
import { UserDetailsSkeleton } from "./skeleton";

export const UserDetailsSheet: FC<UserDetailsSheetProps> = ({
    open,
    onOpenChange,
    selectedUserUuid,
}) => {
    const { data: details, isLoading: isDetailsLoading, isError: isDetailsError, refetch: refetchDetails } = useQuery({
        queryKey: ['user-details', selectedUserUuid],
        queryFn: () => getUserDetails(selectedUserUuid!),
        enabled: !!selectedUserUuid,
    });

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full md:w-md gap-4">
                <SheetHeader>
                    <SheetTitle>User Details</SheetTitle>
                    <SheetDescription>
                        View the user information and associated permissions.
                    </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-y-4 px-4">
                    {isDetailsLoading ? (
                        <UserDetailsSkeleton />
                    ) : isDetailsError ? (
                        <FallbackAction
                            imagePath="/assets/fallback/error.svg"
                            onAction={refetchDetails}
                        />
                    ) : (
                        <>
                            {/* User Name */}
                            <div className="flex flex-col gap-y-1">
                                <span className="text-sm font-medium text-muted-foreground">Name</span>
                                <h3 className="text-sm">{details?.data?.name}</h3>
                            </div>

                            {/* User Email */}
                            <div className="flex flex-col gap-y-1">
                                <span className="text-sm font-medium text-muted-foreground">Email</span>
                                <p className="text-sm">{details?.data?.email}</p>
                            </div>

                            {/* User Role */}
                            <div className="flex flex-col gap-y-1">
                                <span className="text-sm font-medium text-muted-foreground">Role</span>
                                <div>
                                    <Badge className={getRoleBadgeClass(details?.data?.role || 'Customer')}>
                                        {details?.data?.role}
                                    </Badge>
                                </div>
                            </div>

                            {/* Permissions */}
                            <div className="flex flex-col gap-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-muted-foreground">Permissions</span>
                                    <Badge variant="secondary">
                                        {details?.data?.permissions?.length || 0} Permissions
                                    </Badge>
                                </div>
                                {details?.data?.permissions && details.data.permissions.length > 0 ? (
                                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                                        {details.data.permissions.map((permission: string, index: number) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-2 px-3 py-2 border rounded-md bg-accent/50"
                                            >
                                                <IconShield className="size-4 text-primary" />
                                                <span className="text-sm">{permission}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center py-8 text-muted-foreground">
                                        <span className="text-sm">No permissions assigned to this user</span>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
};
