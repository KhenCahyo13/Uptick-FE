import {
    IconFile,
    IconFileTypeJpg,
    IconFileTypePdf,
} from '@tabler/icons-react';

export const getContainerBackgroundByFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) {
        return 'dark:bg-blue-900 bg-blue-100';
    } else if (fileType === 'application/pdf') {
        return 'dark:bg-red-900 bg-red-100';
    } else {
        return 'dark:bg-gray-900 bg-gray-100';
    }
};

export const getTextColorByFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) {
        return 'dark:text-blue-200 text-blue-800';
    } else if (fileType === 'application/pdf') {
        return 'dark:text-red-200 text-red-800';
    } else {
        return 'dark:text-gray-200 text-gray-800';
    }
};

export const getIconByFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) {
        return IconFileTypeJpg;
    } else if (fileType === 'application/pdf') {
        return IconFileTypePdf;
    } else {
        return IconFile;
    }
};

export const formatFileSize = (sizeInBytes: number): string => {
    if (sizeInBytes >= 1_000_000) {
        return (sizeInBytes / 1_000_000).toFixed(2) + ' MB';
    } else if (sizeInBytes >= 1_000) {
        return (sizeInBytes / 1_000).toFixed(2) + ' KB';
    } else {
        return sizeInBytes + ' B';
    }
};
