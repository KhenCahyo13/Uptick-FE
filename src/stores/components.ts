import { create } from 'zustand';

interface ComponentsState {
    openCreateTicketSheet: boolean;
    openNotificationsSheet: boolean;
    openRoleDetailsSheet: boolean;
    openAccountDialog: boolean;
    openUpdateAccountDialog: boolean;
    selectedRoleUuid: string | null;
    setOpenCreateTicketSheet: (value: boolean) => void;
    setOpenNotificationsSheet: (value: boolean) => void;
    setOpenRoleDetailsSheet: (value: boolean) => void;
    setOpenAccountDialog: (value: boolean) => void;
    setOpenUpdateAccountDialog: (value: boolean) => void;
    setSelectedRoleUuid: (uuid: string | null) => void;
}

export const useComponentsStore = create<ComponentsState>((set) => ({
    openCreateTicketSheet: false,
    openNotificationsSheet: false,
    openRoleDetailsSheet: false,
    openAccountDialog: false,
    openUpdateAccountDialog: false,
    selectedRoleUuid: null,
    setOpenCreateTicketSheet: (value: boolean) =>
        set({ openCreateTicketSheet: value }),
    setOpenNotificationsSheet: (value: boolean) =>
        set({ openNotificationsSheet: value }),
    setOpenRoleDetailsSheet: (value: boolean) =>
        set({ openRoleDetailsSheet: value }),
    setOpenAccountDialog: (value: boolean) =>
        set({ openAccountDialog: value }),
    setOpenUpdateAccountDialog: (value: boolean) =>
        set({ openUpdateAccountDialog: value }),
    setSelectedRoleUuid: (uuid: string | null) =>
        set({ selectedRoleUuid: uuid }),
}));
