import { type FC, memo } from "react";

import { FallbackAction } from "@/components/fallback/action";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import type { RolePermissionsCardOverviewProps } from "../types";
import { RolePermissionsCardOverviewSkeleton } from "./skeleton";

const RolePermissionsCardOverview: FC<RolePermissionsCardOverviewProps> = ({
    rolesOverview,
    isRolesOverviewLoading,
    isRolesOverviewError,
    refetchRolesOverview,
}) => (
    <>
        {isRolesOverviewLoading ? (
            <RolePermissionsCardOverviewSkeleton />
        ) : isRolesOverviewError ? (
            <FallbackAction
                onAction={refetchRolesOverview}
            />
        ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-blue-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Total Roles</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-blue-600 md:text-4xl">{rolesOverview?.total_roles}</span>
                            <CardDescription className="text-normal text-muted-foreground">Number of roles in the system</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-green-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Total Permissions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-green-600 md:text-4xl">{rolesOverview?.total_permissions}</span>
                            <CardDescription className="text-normal text-muted-foreground">Number of permissions available</CardDescription>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}
    </>
);

export default memo(RolePermissionsCardOverview);
