import { memo, type FC } from "react";
import type { TicketDetailsViewProps } from "./types";
import TicketDetailsInformation from "./components/information";
import TicketComments from "./components/comments";
import CreateTicketCommentForm from "./components/create-comment-form";
import { Separator } from "@/components/ui/separator";

const TicketDetailsView: FC<TicketDetailsViewProps> = ({
    ticket,
    comments,
    form,
    isTicketLoading,
    isCommentsLoading,
    isCreateCommentLoading
}) => (
    <div className="flex flex-col gap-y-6 relative">
        <TicketDetailsInformation
            ticket={ticket}
            isTicketLoading={isTicketLoading}
        />
        <Separator />
        {/* Comments */}
        <TicketComments
            comments={comments}
            isCommentsLoading={isCommentsLoading}
        />
        {/* Comment Form */}
        <CreateTicketCommentForm
            form={form}
            isCreateCommentLoading={isCreateCommentLoading}
        />
    </div>
);

export default memo(TicketDetailsView);