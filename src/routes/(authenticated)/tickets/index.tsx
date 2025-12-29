import { createFileRoute } from '@tanstack/react-router'

import { Can } from '@/components/permissions/can';
import Tickets from '@/pages/tickets';

export const Route = createFileRoute('/(authenticated)/tickets/')({
    component: () => (
        <Can for='page' permission='tickets.read'>
            <Tickets />
        </Can>
    ),
});