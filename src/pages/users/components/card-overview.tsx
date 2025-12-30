import { type FC, memo } from "react";

import { FallbackAction } from "@/components/fallback/action";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import type { UsersCardOverviewProps } from "../types";
import { UsersCardOverviewSkeleton } from "./skeleton";

const UsersCardOverview: FC<UsersCardOverviewProps> = ({
    usersOverview,
    isUsersOverviewLoading,
    isUsersOverviewError,
    refetchUsersOverview,
}) => (
    <>
        {isUsersOverviewLoading ? (
            <UsersCardOverviewSkeleton />
        ) : isUsersOverviewError ? (
            <FallbackAction
                onAction={refetchUsersOverview}
            />
        ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-blue-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Total Users</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-blue-600 md:text-4xl">{usersOverview?.total_users}</span>
                            <CardDescription className="text-normal text-muted-foreground">Total registered users</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-red-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Admins</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-red-600 md:text-4xl">{usersOverview?.total_admins}</span>
                            <CardDescription className="text-normal text-muted-foreground">Admin users</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-green-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Supports</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-green-600 md:text-4xl">{usersOverview?.total_supports}</span>
                            <CardDescription className="text-normal text-muted-foreground">Support users</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-purple-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Customers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-purple-600 md:text-4xl">{usersOverview?.total_customers}</span>
                            <CardDescription className="text-normal text-muted-foreground">Customer users</CardDescription>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}
    </>
);

export default memo(UsersCardOverview);
