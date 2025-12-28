import { cn } from "@/lib/utils";
import type { FC, ReactNode } from "react";

export interface TtTableCellProps {
    className?: string;
    children: ReactNode;
}

export const TtTableCell: FC<TtTableCellProps> = ({
    className,
    children
}) => (
    <div className={cn(
        'py-2',
        className
    )}>
        <span>{children}</span>
    </div>
);