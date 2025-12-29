import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const TicketCardOverviewSkeleton = () => (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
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