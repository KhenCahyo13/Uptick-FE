import { IconRefresh } from "@tabler/icons-react";
import type { FC } from "react";

import { Button } from "../ui/button";

export interface FallbackActionProps {
    imagePath?: string;
    onAction: () => void;
    actionLabel?: string;
}

export const FallbackAction: FC<FallbackActionProps> = ({
    imagePath = '/assets/fallback/error.svg',
    onAction,
    actionLabel = 'Try Again',
}) => (
    <div className="flex flex-col items-center gap-4">
        {imagePath && (
            <img
                src={imagePath}
                alt="No Data"
                className="mx-auto h-48 w-48 object-contain"
            />
        )}
        <Button onClick={onAction} className="w-fit">
            <IconRefresh />
            {actionLabel}
        </Button>
    </div>
);