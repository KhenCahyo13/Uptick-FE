import { cn } from "@/lib/utils";
import type { LayoutProps } from "@/types/components";
import type { FC } from "react";

export const ContentLayout: FC<LayoutProps> = ({
    children,
    className
}) => (
    <div className={cn(
        'flex flex-col gap-8',
        className
    )}>
        {children}
    </div>
);