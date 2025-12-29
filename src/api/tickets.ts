import { authenticatedApi } from '@/lib/axios';
import type { ApiBaseResponse, ApiPagination } from '@/types/api';
import type { Ticket, TicketOverview } from '@/types/ticket';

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

export const getTicketsOverview = async (): Promise<
    ApiBaseResponse<TicketOverview, null, null>
> => {
    const response = await authenticatedApi.get('/tickets/overview');

    return response.data;
};
