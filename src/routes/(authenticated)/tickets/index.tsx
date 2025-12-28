import { createFileRoute } from '@tanstack/react-router'

import Tickets from '@/pages/tickets';

export const Route = createFileRoute('/(authenticated)/tickets/')({
    component: Tickets,
});