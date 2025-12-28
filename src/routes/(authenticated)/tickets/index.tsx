import Tickets from '@/pages/tickets';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authenticated)/tickets/')({
    component: Tickets,
});