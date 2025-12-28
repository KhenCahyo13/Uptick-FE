import { createFileRoute } from '@tanstack/react-router'

import Dashboard from '@/pages/dashboard';

export const Route = createFileRoute('/(authenticated)/')({
    component: Dashboard,
});