import { createFileRoute, useNavigate } from '@tanstack/react-router'

import { useEffect } from 'react';

export const Route = createFileRoute('/(authenticated)/')({
    component: () => {
        const navigate = useNavigate();

        useEffect(() => {
            navigate({ to: '/tickets' })
        }, [])
    },
});