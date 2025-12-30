import type { CreateTicketFormValues } from '@/components/layout/create-ticket-sheet';
import { authenticatedApi } from '@/lib/axios';
import type { CreateTicketCommentFormValues } from '@/pages/tickets/details/types';
import type { ApiBaseResponse, ApiPagination } from '@/types/api';
import type {
    Ticket,
    TicketComment,
    TicketHistory,
    TicketOverview,
} from '@/types/ticket';

export const getTickets = async (
    search: string,
    limit: number,
    page: number,
    priority?: number,
    status?: number
): Promise<ApiBaseResponse<Ticket[], ApiPagination, null>> => {
    const response = await authenticatedApi.get('/tickets', {
        params: {
            search,
            limit,
            page,
            priority,
            status,
        },
    });

    return response.data;
};

export const getTicketDetails = async (
    ticketId: string
): Promise<ApiBaseResponse<Ticket, null, null>> => {
    const response = await authenticatedApi.get(`/tickets/${ticketId}`);

    return response.data;
};

export const getTicketsOverview = async (): Promise<
    ApiBaseResponse<TicketOverview, null, null>
> => {
    const response = await authenticatedApi.get('/tickets/overview');

    return response.data;
};

export const getTicketComments = async (
    ticketId: string
): Promise<ApiBaseResponse<TicketComment[], null, null>> => {
    const response = await authenticatedApi.get(
        `/tickets/${ticketId}/comments`
    );

    return response.data;
};

export const getTicketHistories = async (
    ticketId: string
): Promise<ApiBaseResponse<TicketHistory[], null, null>> => {
    const response = await authenticatedApi.get(
        `/tickets/${ticketId}/histories`
    );

    return response.data;
};

export const createTicket = async (
    payload: CreateTicketFormValues
): Promise<ApiBaseResponse<Ticket, null, null>> => {
    const formData = new FormData();
    formData.append('title', payload.title);
    formData.append('description', payload.description);
    formData.append('priority', payload.priority);

    if (payload.attachments) {
        payload.attachments.forEach((file, index) => {
            formData.append(`attachments[${index}]`, file);
        });
    }

    const response = await authenticatedApi.post('/tickets', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

export const createTicketComment = async (
    ticketId: string,
    payload: CreateTicketCommentFormValues
): Promise<ApiBaseResponse<TicketComment, null, null>> => {
    const formData = new FormData();
    formData.append('comment', payload.comment);

    if (payload.attachments) {
        payload.attachments.forEach((file, index) => {
            formData.append(`attachments[${index}]`, file);
        });
    }

    const response = await authenticatedApi.post(
        `/tickets/${ticketId}/comments`,
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    );

    return response.data;
};

export const markTicketAsResolved = async (
    ticketId: string
): Promise<ApiBaseResponse<Ticket, null, null>> => {
    const response = await authenticatedApi.post(
        `/tickets/${ticketId}/mark-as-resolved`
    );

    return response.data;
};

export const markTicketAsClosed = async (
    ticketId: string
): Promise<ApiBaseResponse<Ticket, null, null>> => {
    const response = await authenticatedApi.post(
        `/tickets/${ticketId}/mark-as-closed`
    );

    return response.data;
};
