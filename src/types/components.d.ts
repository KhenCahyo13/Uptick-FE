import type { ReactNode } from 'react';

export interface LayoutProps {
    children?: ReactNode;
    className?: string;
}

export interface Filter {
    key: string;
    value: string | number | boolean;
}
