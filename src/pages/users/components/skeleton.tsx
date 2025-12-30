import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const UsersCardOverviewSkeleton = () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {[...Array(4)].map((_, index) => (
            <Card key={index} className="shadow-xs py-5 gap-2">
                <CardHeader>
                    <Skeleton className="h-5 w-24" />
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-y-2">
                        <Skeleton className="h-10 w-16" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
);

export const UserDetailsSkeleton = () => (
    <div className="flex flex-col gap-y-4">
        <div className="flex flex-col gap-y-1">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-6 w-32" />
        </div>
        <div className="flex flex-col gap-y-1">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-5 w-48" />
        </div>
        <div className="flex flex-col gap-y-1">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-6 w-24" />
        </div>
        <div className="flex flex-col gap-y-2">
            <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-24" />
            </div>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                {[...Array(4)].map((_, index) => (
                    <Skeleton key={index} className="h-10 w-full" />
                ))}
            </div>
        </div>
    </div>
);
