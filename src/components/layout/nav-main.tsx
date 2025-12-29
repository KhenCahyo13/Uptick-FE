import { IconCirclePlusFilled, IconDashboard, IconLock, IconMail, IconUsers } from "@tabler/icons-react"
import { Link, useMatchRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button"
import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils";
import { useComponentsStore } from "@/stores/components";

import { Can } from "../permissions/can";

const navItems = [
    {
        title: "Dashboard",
        url: "/",
        icon: IconDashboard,
        permission: 'dashboard'
    },
    {
        title: "User",
        url: "/",
        icon: IconUsers,
        permission: 'users.read'
    },
    {
        title: "Role & Permission",
        url: "/",
        icon: IconLock,
        permission: 'roles.read'
    },
    {
        title: "Tickets",
        url: "/tickets",
        icon: IconMail,
        permission: 'tickets.read'
    },
];

export function NavMain() {
    const { setOpenCreateTicketSheet } = useComponentsStore();
    const matchRoute = useMatchRoute();

    return (
        <SidebarGroup>
            <SidebarGroupContent className="flex flex-col gap-2">
                <SidebarMenu>
                    <SidebarMenuItem className="flex items-center gap-2">
                        <SidebarMenuButton
                            tooltip="Quick Create"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
                            onClick={() => setOpenCreateTicketSheet(true)}
                        >
                            <IconCirclePlusFilled />
                            <span>Quick Create Ticket</span>
                        </SidebarMenuButton>
                        <Button
                            size="icon"
                            className="size-8 group-data-[collapsible=icon]:opacity-0"
                            variant="outline"
                        >
                            <IconMail />
                            <span className="sr-only">Inbox</span>
                        </Button>
                    </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                    {navItems.map((item) => {
                        const isActive = matchRoute({
                            to: item.url,
                            fuzzy: false
                        });

                        return (
                            <>
                                {item.title === 'Dashboard' ? (
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            tooltip={item.title}
                                            asChild
                                            className={cn(
                                                isActive !== false && "bg-primary/10 font-medium"
                                            )}
                                        >
                                            <Link to={item.url}>
                                                {item.icon && <item.icon />}
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ) : (
                                    <Can key={item.title} permission={item.permission!}>
                                        <SidebarMenuItem>
                                            <SidebarMenuButton
                                                tooltip={item.title}
                                                asChild
                                                className={cn(
                                                    isActive !== false && "bg-primary/10 font-medium"
                                                )}
                                            >
                                                <Link to={item.url}>
                                                    {item.icon && <item.icon />}
                                                    <span>{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    </Can>
                                )}
                            </>
                        )
                    })}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}
