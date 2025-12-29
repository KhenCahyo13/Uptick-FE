import { create } from 'zustand';

interface ComponentsState {
    openCreateTicketSheet: boolean;
    setOpenCreateTicketSheet: (value: boolean) => void;
}

export const useComponentsStore = create<ComponentsState>((set) => ({
    openCreateTicketSheet: false,
    setOpenCreateTicketSheet: (value: boolean) =>
        set({ openCreateTicketSheet: value }),
}));
