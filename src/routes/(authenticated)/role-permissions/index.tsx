import { createFileRoute } from '@tanstack/react-router'

import { Can } from '@/components/permissions/can';
import RolePermissions from '@/pages/role-permissions';

export const Route = createFileRoute('/(authenticated)/role-permissions/')({
    component: () => (
        <Can for='page' permission='tickets.read'>
            <RolePermissions />
        </Can>
    ),
});