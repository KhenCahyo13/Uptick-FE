import { IconMoon, IconSun } from "@tabler/icons-react"
import { useMatches } from "@tanstack/react-router"
import { useMemo } from "react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useTheme } from "@/hooks/use-theme"

import { NavNotifications } from "./nav-notifications"

export function SiteHeader() {
    const matches = useMatches();
    const currentMatch = matches[matches.length - 1];
    const { theme, toggleTheme } = useTheme();

    const pageTitle = useMemo(() => {
        const path = currentMatch?.pathname || "/";

        if (path === "/") return "Dashboard";
        if (path.startsWith("/tickets")) return "Tickets";

        // Capitalize first letter of path segment
        const segments = path.split("/").filter(Boolean);
        return segments[segments.length - 1]
            ?.split("-")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ") || "Dashboard";
    }, [currentMatch?.pathname]);

    return (
        <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
                <SidebarTrigger className="-ml-1 text-primary" />
                <Separator
                    orientation="vertical"
                    className="mx-1 data-[orientation=vertical]:h-4"
                />
                <h1 className="font-medium text-primary">{pageTitle}</h1>
                <div className="ml-auto flex items-center gap-2">
                    <NavNotifications />
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Toggle theme"
                        aria-pressed={theme === "dark"}
                        onClick={toggleTheme}
                    >
                        {theme === "dark" ? <IconSun /> : <IconMoon />}
                    </Button>
                </div>
            </div>
        </header>
    )
}
