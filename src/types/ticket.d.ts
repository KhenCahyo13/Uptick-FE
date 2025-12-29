export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed';

export interface Ticket {
    id: string;
    code: string;
    title: string;
    description: string;
    priority: number;
    status: number;
    created_by: string;
    assigned_to: string;
    created_at: string;
    updated_at: string;
    priority_label: TicketPriority;
    status_label: TicketStatus;
    assignee?: TicketUser;
    creator?: TicketUser;
}

export interface TicketUser {
    id: string;
    name: string;
    email: string;
    email_verified_at: string;
    created_at: string;
    updated_at: string;
}

export interface TicketOverview {
    open: number;
    in_progress: number;
    resolved: number;
    closed: number;
}
