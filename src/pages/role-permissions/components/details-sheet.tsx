import { IconShield } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { type FC } from "react";

import { getRoleDetails } from "@/api/roles";
import { FallbackAction } from "@/components/fallback/action";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import type { Permission } from "@/types/role-permissions";

import type { RoleDetailsSheetProps } from "../types";
import { RoleDetailsSkeleton } from "./skeleton";

export const RoleDetailsSheet: FC<RoleDetailsSheetProps> = ({
    open,
    onOpenChange,
    selectedRoleUuid,
}) => {
    const { data: details, isLoading: isDetailsLoading, isError: isDetailsError, refetch: refetchDetails } = useQuery({
        queryKey: ['role-details', selectedRoleUuid],
        queryFn: () => getRoleDetails(selectedRoleUuid!),
        enabled: !!selectedRoleUuid,
    });

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full md:w-md gap-4">
                <SheetHeader>
                    <SheetTitle>Role Details</SheetTitle>
                    <SheetDescription>
                        View the role information and its associated permissions.
                    </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-y-4 px-4">
                    {isDetailsLoading ? (
                        <RoleDetailsSkeleton />
                    ) : isDetailsError ? (
                        <FallbackAction
                            imagePath="/assets/fallback/error.svg"
                            onAction={refetchDetails}
                        />
                    ) : (
                        <>
                            {/* Role Name */}
                            <div className="flex flex-col gap-y-1">
                                <span className="text-sm font-medium text-muted-foreground">Role Name</span>
                                <h3 className="text-lg font-semibold">{details?.data?.name}</h3>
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
                                        {details.data.permissions.map((permission: Permission) => (
                                            <div
                                                key={permission.uuid}
                                                className="flex items-center gap-2 px-3 py-2 border rounded-md bg-accent/50"
                                            >
                                                <IconShield className="size-4 text-primary" />
                                                <span className="text-sm">{permission.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center py-8 text-muted-foreground">
                                        <span className="text-sm">No permissions assigned to this role</span>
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