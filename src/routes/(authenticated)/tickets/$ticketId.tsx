import { createFileRoute } from '@tanstack/react-router'

import { Can } from '@/components/permissions/can';
import TicketDetails from '@/pages/tickets/details';

export const Route = createFileRoute('/(authenticated)/tickets/$ticketId')({
    component: () => (
        <Can for='page' permission='tickets.read'>
            <TicketDetails />
        </Can>
    ),
});