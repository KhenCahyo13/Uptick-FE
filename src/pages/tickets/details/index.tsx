import { useParams } from "@tanstack/react-router";
import TicketDetailsView from "./view"
import { useQuery } from "@tanstack/react-query";
import { getTicketComments, getTicketDetails } from "@/api/tickets";
import { FallbackAction } from "@/components/fallback/action";

const TicketDetails = () => {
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
        isTicketLoading={isTicketLoading}
        isCommentsLoading={isCommentsLoading}
    />;
};

export default TicketDetails;