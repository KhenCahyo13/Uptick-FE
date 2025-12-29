import { createFileRoute } from '@tanstack/react-router'

import Tickets from '@/pages/tickets';
import { Can } from '@/components/permissions/can';

export const Route = createFileRoute('/(authenticated)/tickets/')({
    component: () => (
        <Can for='page' permission='tickets.read'>
            <Tickets />
        </Can>
    ),
});