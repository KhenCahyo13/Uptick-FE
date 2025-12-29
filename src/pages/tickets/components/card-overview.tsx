import { memo, type FC } from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TicketCardOverviewProps } from "../types";
import { TicketCardOverviewSkeleton } from "./skeleton";
import { FallbackAction } from "@/components/fallback/action";

const TicketCardOverview: FC<TicketCardOverviewProps> = ({
    ticketsOverview,
    isTicketsOverviewLoading,
    isTicketsOverviewError,
    refetchTicketsOverview,
}) => (
    <>
        {isTicketsOverviewLoading ? (
            <TicketCardOverviewSkeleton />
        ) : isTicketsOverviewError ? (
            <FallbackAction
                onAction={refetchTicketsOverview}
            />
        ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-blue-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Open Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-blue-600 md:text-4xl">{ticketsOverview?.open}</span>
                            <CardDescription className="text-normal text-muted-foreground">Number of your open tickets</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-yellow-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">In Progress Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-yellow-600 md:text-4xl">{ticketsOverview?.in_progress}</span>
                            <CardDescription className="text-normal text-muted-foreground">Number of in progress tickets</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-green-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Resolved Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-green-600 md:text-4xl">{ticketsOverview?.resolved}</span>
                            <CardDescription className="text-normal text-muted-foreground">Number of your resolved tickets</CardDescription>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-xs py-5 gap-2 border-l-4 border-l-red-500">
                    <CardHeader>
                        <CardTitle className="font-normal text-muted-foreground">Closed Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col gap-y-2">
                            <span className="text-3xl font-bold text-red-600 md:text-4xl">{ticketsOverview?.closed}</span>
                            <CardDescription className="text-normal text-muted-foreground">Number of your closed tickets</CardDescription>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}
    </>
);

export default memo(TicketCardOverview);