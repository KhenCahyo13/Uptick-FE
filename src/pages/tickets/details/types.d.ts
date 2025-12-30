import type z from "zod";

import type { Ticket, TicketComment } from "@/types/ticket";

import type { createTicketCommentFormSchema } from "./schema";

export type CreateTicketCommentFormValues = z.infer<typeof createTicketCommentFormSchema>;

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

export interface CreateTicketCommentFormProps {
    form : ReturnType<typeof import("@tanstack/react-form").useForm<CreateTicketCommentFormValues>>;
    isCreateCommentLoading: boolean;
}

export type TicketDetailsViewProps = TicketDetailsInformationProps & TicketCommentsProps & CreateTicketCommentFormProps;