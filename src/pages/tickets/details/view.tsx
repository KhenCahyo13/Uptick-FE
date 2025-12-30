import { type FC,memo } from "react";

import { Separator } from "@/components/ui/separator";

import TicketComments from "./components/comments";
import CreateTicketCommentForm from "./components/create-comment-form";
import TicketDetailsInformation from "./components/information";
import type { TicketDetailsViewProps } from "./types";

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