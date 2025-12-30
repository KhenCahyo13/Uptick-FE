import { IconFile, IconFileTypeJpg, IconFileTypePdf } from "@tabler/icons-react";

export const getContainerBackgroundByFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) {
        return 'bg-blue-100';
    } else if (fileType === 'application/pdf') {
        return 'bg-red-100';
    } else {
        return 'bg-gray-100';
    }
}

export const getTextColorByFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) {
        return 'text-blue-800';
    } else if (fileType === 'application/pdf') {
        return 'text-red-800';
    } else {
        return 'text-gray-800';
    }
}

export const getIconByFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) {
        return IconFileTypeJpg;
    } else if (fileType === 'application/pdf') {
        return IconFileTypePdf;
    } else {
        return IconFile;
    }
}

export const formatFileSize = (sizeInBytes: number): string => {
    if (sizeInBytes >= 1_000_000) {
        return (sizeInBytes / 1_000_000).toFixed(2) + ' MB';
    } else if (sizeInBytes >= 1_000) {
        return (sizeInBytes / 1_000).toFixed(2) + ' KB';
    } else {
        return sizeInBytes + ' B';
    }
}