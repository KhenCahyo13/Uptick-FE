import type { TicketPriority } from "@/types/ticket";

export const getPriorityBadgeClass = (priority: TicketPriority) => {
    switch (priority) {
        case 'Low':
            return 'bg-green-100 text-green-800';
        case 'Medium':
            return 'bg-yellow-100 text-yellow-800';
        case 'High':
            return 'bg-orange-100 text-orange-800';
        case 'Urgent':
            return 'bg-red-100 text-red-800';
        default:
            return 'bg-gray-100 text-gray-800';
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