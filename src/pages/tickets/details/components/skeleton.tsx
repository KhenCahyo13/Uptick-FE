import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export const TicketDetailsInformationSkeleton = () => (
    <div className="flex flex-col gap-y-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-y-0.5">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-6 w-64" />
            </div>
            <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-24" />
            </div>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-2.5">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="flex flex-col gap-y-1">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-48" />
                </div>
            </div>
            <div className="flex flex-col items-end gap-y-1">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-6 w-36" />
            </div>
        </div>
        <Skeleton className="h-32 w-full rounded-md" />
        <div className="flex flex-wrap items-center gap-x-2">
            <Skeleton className="h-16 w-48 rounded-md" />
            <Skeleton className="h-16 w-48 rounded-md" />
        </div>
    </div>
);

export const TicketCommentsSkeleton = () => (
    <div className="flex flex-col gap-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex gap-x-2">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="px-4 py-3 rounded-md rounded-tl-none bg-muted w-full flex flex-col gap-y-2">
                    <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-y-0.5">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-40" />
                        </div>
                        <Skeleton className="h-6 w-28" />
                    </div>
                    <Skeleton className="h-16 w-full" />
                    <div className="mt-2 flex flex-wrap items-center gap-x-2">
                        <Skeleton className="h-8 w-40 rounded" />
                    </div>
                </div>
            </div>
        ))}
    </div>
);