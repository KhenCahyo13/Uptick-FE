import { createFileRoute } from '@tanstack/react-router'

import Dashboard from '@/pages/dashboard';
import { Can } from '@/components/permissions/can';

export const Route = createFileRoute('/(authenticated)/')({
    component: () => (
        <Can for='page' permission='dashboard'>
            <Dashboard />
        </Can>
    ),
});