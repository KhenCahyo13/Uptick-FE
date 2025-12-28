import { useEffect, type CSSProperties, type FC } from "react"
import { SidebarInset, SidebarProvider } from "../ui/sidebar"
import { AppSidebar } from "./app-sidebar"
import { SiteHeader } from "./site-header"
import type { LayoutProps } from "@/types/components"
import { Outlet, useNavigate } from "@tanstack/react-router"
import { useAuthStore } from "@/stores/auth-store"

export const AuthenticatedLayout: FC<LayoutProps> = ({
    children
}) => {
    const navigate = useNavigate();
    const { tokens } = useAuthStore();

    useEffect(() => {
        if (!tokens) {
            navigate({ to: '/login' });
        }
    }, [tokens]);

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