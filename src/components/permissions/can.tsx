import type { FC, ReactNode } from "react";

import { useAuthStore } from "@/stores/auth-store";

import { FallbackImage } from "../fallback/image";

export interface CanProps {
    for?: 'component' | 'page';
    permission: string;
    children: ReactNode;
}

export const Can: FC<CanProps> = ({ for: forType = 'component', permission, children }) => {
    const { user } = useAuthStore();

    if (user?.permissions.includes(permission)) {
        return <>{children}</>;
    }

    return forType === 'component' ? null : <div className="h-160 flex items-center justify-center">
        <FallbackImage
            imageClassName="h-64 w-64"
            imagePath="/assets/fallback/401.svg"
            label="You don't have permission for this page."
        />
    </div>;
}