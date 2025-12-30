import { createFileRoute } from '@tanstack/react-router'

import { Can } from '@/components/permissions/can';
import Users from '@/pages/users';

export const Route = createFileRoute('/(authenticated)/users/')({
    component: () => (
        <Can for='page' permission='users.read'>
            <Users />
        </Can>
    ),
});