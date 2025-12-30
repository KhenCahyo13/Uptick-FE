import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const RolePermissionsCardOverviewSkeleton = () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
            <Card key={i} className="shadow-xs py-5 gap-2">
                <CardHeader>
                    <Skeleton className="h-5 w-32" />
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-y-2">
                        <Skeleton className="h-10 w-16" />
                        <Skeleton className="h-4 w-48" />
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
);

export const RoleDetailsSkeleton = () => (
    <div className="flex flex-col gap-y-4">
        <div className="flex flex-col gap-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-6 w-40" />
        </div>
        <div className="flex flex-col gap-y-2">
            <Skeleton className="h-4 w-32" />
            <div className="grid grid-cols-2 gap-2">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Skeleton key={index} className="h-8 w-full" />
                ))}
            </div>
        </div>
    </div>
);

export const AssignPermissionsSkeleton = () => (
    <div className="flex flex-col gap-y-4">
        <div className="flex flex-col gap-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-full" />
        </div>
    </div>
);