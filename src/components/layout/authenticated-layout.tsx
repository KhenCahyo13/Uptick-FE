import { Outlet, useNavigate } from "@tanstack/react-router"
import { type CSSProperties, type FC,useEffect } from "react"

import { useAuthStore } from "@/stores/auth-store"
import type { LayoutProps } from "@/types/components"

import { SidebarInset, SidebarProvider } from "../ui/sidebar"
import { AppSidebar } from "./app-sidebar"
import AccountDialog from "./account-dialog"
import { CreateTicketSheet } from "./create-ticket-sheet"
import { SiteHeader } from "./site-header"
import { NotificationsSheet } from "./notifications-sheet"
import UpdateAccountDialog from "./update-account-dialog"

export const AuthenticatedLayout: FC<LayoutProps> = ({
    children
}) => {
    const navigate = useNavigate();
    const { tokens } = useAuthStore();

    useEffect(() => {
        if (!tokens) {
            navigate({ to: '/login' });
        }
    }, [tokens, navigate]);

    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                } as CSSProperties
            }
        >
            <AppSidebar variant="inset" />
            <SidebarInset>
                <CreateTicketSheet />
                <NotificationsSheet />
                <AccountDialog />
                <UpdateAccountDialog />
                <SiteHeader />
                <div className="flex flex-1 flex-col">
                    <div className="@container/main flex flex-1 flex-col gap-2">
                        <div className="flex flex-col gap-4 px-6 py-4 md:gap-6 md:py-6">
                            {children ?? <Outlet />}
                        </div>
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}