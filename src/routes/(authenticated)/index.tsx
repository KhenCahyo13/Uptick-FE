import { createFileRoute } from '@tanstack/react-router'

import { Can } from '@/components/permissions/can';
import Dashboard from '@/pages/dashboard';

export const Route = createFileRoute('/(authenticated)/')({
    component: () => (
        <Can for='page' permission='dashboard'>
            <Dashboard />
        </Can>
    ),
});