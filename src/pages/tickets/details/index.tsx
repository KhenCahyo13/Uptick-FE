import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";
import { toast } from "sonner";

import { createTicketComment, getTicketComments, getTicketDetails } from "@/api/tickets";
import { FallbackAction } from "@/components/fallback/action";

import { createTicketCommentFormDefaultValues, createTicketCommentFormSchema } from "./schema";
import type { CreateTicketCommentFormValues } from "./types";
import TicketDetailsView from "./view"

const TicketDetails = () => {
    const queryClient = useQueryClient();
    const { ticketId } = useParams({ from: '/(authenticated)/tickets/$ticketId' });

    const { data: ticket, isLoading: isTicketLoading, isError: isTicketError, refetch: refetchTicket } = useQuery({
        queryKey: ['ticket-details', ticketId],
        queryFn: () => getTicketDetails(ticketId),
        enabled: !!ticketId,
    })

    const { data: comments, isLoading: isCommentsLoading, isError: isCommentsError, refetch: refetchComments } = useQuery({
        queryKey: ['ticket-comments', ticketId],
        queryFn: () => getTicketComments(ticketId),
        enabled: !!ticketId,
    })

    const createTicketCommentMutation = useMutation({
        mutationFn: (payload: CreateTicketCommentFormValues) => createTicketComment(ticketId!, payload),
    });

    const createTicketCommentForm = useForm({
        defaultValues: createTicketCommentFormDefaultValues,
        validators: {
            onSubmit: createTicketCommentFormSchema
        },
        onSubmit: async ({ value }) => {
            createTicketCommentMutation.mutate(value, {
                onSuccess: (data) => {
                    if (data.success) {
                        queryClient.invalidateQueries({ queryKey: ['ticket-comments', ticketId] });
                        toast.success(data.message);
                        createTicketCommentForm.reset();
                    } else {
                        toast.error(data.message);
                    }
                },
                onError: () => {
                    toast.error("Failed to create comment. Please try again.");
                }
            })
        }
    })

    if (isTicketError || isCommentsError) {
        return (
            <div className="min-h-72 flex items-center justify-center">
                <FallbackAction onAction={() => {
                    refetchTicket();
                    refetchComments();
                }} />
            </div>
        )
    }

    return <TicketDetailsView
        ticket={ticket?.data}
        comments={comments?.data}
        form={createTicketCommentForm}
        isTicketLoading={isTicketLoading}
        isCommentsLoading={isCommentsLoading}
        isCreateCommentLoading={createTicketCommentMutation.isPending}
    />;
};

export default TicketDetails;