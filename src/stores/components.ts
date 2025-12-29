import { create } from 'zustand';

interface ComponentsState {
    openCreateTicketSheet: boolean;
    openNotificationsSheet: boolean;
    setOpenCreateTicketSheet: (value: boolean) => void;
    setOpenNotificationsSheet: (value: boolean) => void;
}

export const useComponentsStore = create<ComponentsState>((set) => ({
    openCreateTicketSheet: false,
    openNotificationsSheet: false,
    setOpenCreateTicketSheet: (value: boolean) =>
        set({ openCreateTicketSheet: value }),
    setOpenNotificationsSheet: (value: boolean) =>
        set({ openNotificationsSheet: value }),
}));
