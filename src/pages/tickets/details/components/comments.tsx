import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { memo, type FC } from "react";
import type { TicketCommentItemProps, TicketCommentsProps } from "../types";
import { formatToLocalDateTime } from "@/lib/datetime";
import { cn } from "@/lib/utils";
import { getContainerBackgroundByFileType, getIconByFileType, getTextColorByFileType } from "@/lib/file-type";
import { TicketCommentsSkeleton } from "./skeleton";
import { FallbackImage } from "@/components/fallback/image";

const TicketComments: FC<TicketCommentsProps> = ({
    comments,
    isCommentsLoading
}) => (
    <div className="flex flex-col gap-y-4">
        <div className="flex items-center justify-between">
            <p className="font-medium">Comments</p>
            <p className="text-sm text-muted-foreground">{comments?.length} comments</p>
        </div>
        {isCommentsLoading ? (
            <TicketCommentsSkeleton />
        ) : (
            comments && comments.length > 0 ? (
                <div className="flex flex-col gap-y-4">
                    {comments.map((comment) => (
                        <TicketCommentItem key={comment.id} comment={comment} />
                    ))}
                </div>
            ) : (
                <div className="text-sm">
                    <FallbackImage imagePath="/assets/fallback/empty.svg" label="No comments found for this ticket." />
                </div>
            )
        )}
    </div>
);

const TicketCommentItem: FC<TicketCommentItemProps> = ({
    comment
}) => (
    <div className="flex gap-x-2">
        <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-primary text-white font-medium">{comment.commentator.name.slice(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="px-4 py-3 rounded-md rounded-tl-none bg-muted w-full flex flex-col gap-y-2">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-y-0.5">
                    <p className="text-sm font-medium">{comment.commentator.name}</p>
                    <p className="text-xs text-muted-foreground">{formatToLocalDateTime(comment.created_at)}</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">
                    {comment.attachments?.length} Attachments
                </Badge>
            </div>
            <p className="text-sm">{comment.comment}</p>
            {comment.attachments && comment.attachments.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-x-2">
                    {comment.attachments.map((attachment) => {
                        const IconFileType = getIconByFileType(attachment.mime);

                        return (
                            <a href={attachment.url} target="__blank" key={attachment.id} className={cn(
                                'py-1 px-2 rounded flex items-center gap-x-2',
                                getContainerBackgroundByFileType(attachment.mime)
                            )}>
                                <IconFileType className={getTextColorByFileType(attachment.mime)} />
                                <span className="text-sm font-medium">{attachment.name.slice(0, 30)}</span>
                            </a>
                        )
                    })}
                </div>
            )}
        </div>
    </div>
);

export default memo(TicketComments);