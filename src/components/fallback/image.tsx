import type { FC } from "react";

export interface FallbackImageProps {
    imagePath?: string;
    label: string;
}

export const FallbackImage: FC<FallbackImageProps> = ({
    imagePath,
    label,
}) => (
    <div className="flex flex-col gap-4">
        {imagePath && (
            <img
                src={imagePath}
                alt="No Data"
                className="mx-auto h-48 w-48 object-contain"
            />
        )}
        <p className="text-center text-muted-foreground">{label}</p>
    </div>
);