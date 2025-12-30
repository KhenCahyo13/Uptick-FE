import type { TicketPriority } from '@/types/ticket';

export const getPriorityBadgeClass = (priority: TicketPriority | number) => {
    switch (priority) {
        case 'Low':
        case 1:
            return 'bg-green-100 text-green-800';
        case 'Medium':
        case 2:
            return 'bg-yellow-100 text-yellow-800';
        case 'High':
        case 3:
            return 'bg-orange-100 text-orange-800';
        case 'Urgent':
        case 4:
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

export const getPriorityIconColor = (priority: TicketPriority | number) => {
    switch (priority) {
        case 'Low':
        case 1:
            return 'text-green-800';
        case 'Medium':
        case 2:
            return 'text-yellow-800';
        case 'High':
        case 3:
            return 'text-orange-800';
        case 'Urgent':
        case 4:
            return 'text-red-800';
        default:
            return 'text-gray-800';
    }
};

export const getStatusBadgeClass = (status: string) => {
    switch (status) {
        case 'Open':
            return 'bg-blue-100 text-blue-800';
        case 'In Progress':
            return 'bg-yellow-100 text-yellow-800';
        case 'Resolved':
            return 'bg-green-100 text-green-800';
        case 'Closed':
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

export const getPriorityLabel = (priority: number) => {
    switch (priority) {
        case 1:
            return 'Low';
        case 2:
            return 'Medium';
        case 3:
            return 'High';
        case 4:
            return 'Urgent';
        default:
            return 'Unknown';
    }
};
