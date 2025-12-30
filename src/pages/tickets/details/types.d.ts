import type { Ticket, TicketComment } from "@/types/ticket";

export interface TicketDetailsInformationProps {
    ticket: Ticket | undefined;
    isTicketLoading: boolean;
}

export interface TicketCommentsProps {
    comments: TicketComment[] | undefined;
    isCommentsLoading: boolean;
}

export interface TicketCommentItemProps {
    comment: TicketComment;
}

export type TicketDetailsViewProps = TicketDetailsInformationProps & TicketCommentsProps;