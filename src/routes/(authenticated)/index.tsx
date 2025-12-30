import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react';

const AuthenticatedRoot = () => {
    const navigate = useNavigate();

    useEffect(() => {
        navigate({ to: '/tickets' });
    }, [navigate]);

    return null;
};

export const Route = createFileRoute('/(authenticated)/')({
    component: AuthenticatedRoot,
});