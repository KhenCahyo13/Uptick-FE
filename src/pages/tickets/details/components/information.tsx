import { type FC,memo } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatToLocalDateTime } from "@/lib/datetime";
import { formatFileSize, getContainerBackgroundByFileType, getIconByFileType, getTextColorByFileType } from "@/lib/file-type";
import { getPriorityBadgeClass, getStatusBadgeClass } from "@/lib/ticket";
import { cn } from "@/lib/utils";

import type { TicketDetailsInformationProps } from "../types";
import { TicketDetailsInformationSkeleton } from "./skeleton";

const TicketDetailsInformation: FC<TicketDetailsInformationProps> = ({
    ticket,
    isTicketLoading,
}) => (
    isTicketLoading ? (
        <TicketDetailsInformationSkeleton />
    ) : (
        <div className="flex flex-col gap-y-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-y-0.5">
                    <p className="text-sm font-medium text-muted-foreground">{ticket?.code}</p>
                    <p className="font-medium">{ticket?.title}</p>
                </div>
                <div className="flex items-center gap-2">
                    <Badge className={getPriorityBadgeClass(ticket?.priority_label ?? 5)}>
                        {ticket?.priority_label ?? 'Unknown'}
                    </Badge>
                    <Badge className={getStatusBadgeClass(ticket?.status_label ?? 'Unknown')}>
                        {ticket?.status_label ?? 'Unknown'}
                    </Badge>
                </div>
            </div>
            <Separator />
            <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-x-2.5">
                    <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary text-white font-medium">{ticket?.creator?.name?.slice(0, 2)?.toUpperCase() ?? '--'}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium">{ticket?.creator?.name}</p>
                        <p className="text-xs text-muted-foreground">{ticket?.creator?.email}</p>
                    </div>
                </div>
                <div className="flex flex-col items-start gap-y-1 md:items-end">
                    <p className="text-sm text-muted-foreground">{ticket?.created_at ? formatToLocalDateTime(ticket.created_at) : '-'}</p>
                    <Badge className={cn(
                        ticket?.assignee ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    )}>{ticket?.assignee ? `Assigned to ${ticket.assignee.name}` : 'Not Assigned Yet'}</Badge>
                </div>
            </div>
            <div className="p-4 rounded-md bg-muted text-sm">
                <div dangerouslySetInnerHTML={{ __html: ticket?.description || '' }} />
            </div>
            {ticket?.attachments && ticket.attachments.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                    {ticket.attachments.map((attachment) => {
                        const IconFileType = getIconByFileType(attachment.mime);

                        return (
                            <a href={attachment.url} target="__blank" key={attachment.id} className={cn(
                                'py-2 px-4 rounded-md flex items-center gap-x-2 cursor-pointer',
                                getContainerBackgroundByFileType(attachment.mime)
                            )}>
                                <IconFileType className={cn(
                                    'w-7 h-7',
                                    getTextColorByFileType(attachment.mime)
                                )} />
                                <div className="flex flex-col">
                                    <p className="text-sm font-medium">{attachment.name.slice(0, 30)}</p>
                                    <p className="text-xs text-muted-foreground font-medium">{formatFileSize(attachment.size)}</p>
                                </div>
                            </a>
                        )
                    })}
                </div>
            )}
        </div>
    )

);

export default memo(TicketDetailsInformation);