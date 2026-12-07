
import SidebarHeader from "./SidebarHeader";
import SidebarMenu from "./SidebarMenu";
import SidebarFooter from "./SidebarFooter";

import { cn } from "@/lib/utils";

export default function Sidebar({
    collapsed = false,
    mobile = false,
    onNavigate,
}) {
    const isCollapsed = mobile ? false : collapsed;

    return (
        <aside
            className={cn(
                "flex h-full flex-col bg-[#E2E8F0]",
                !mobile &&
                "sticky top-16 hidden h-[calc(100vh-4rem)] shrink-0 border-r border-slate-300 transition-[width] duration-300 md:flex",
                !mobile && (collapsed ? "w-[72px]" : "w-64"),
                mobile && "w-full"
            )}
        >
            <SidebarHeader collapsed={isCollapsed} />

            <SidebarMenu
                collapsed={isCollapsed}
                mobile={mobile}
                onNavigate={onNavigate}
            />

            <SidebarFooter
                collapsed={isCollapsed}
                onNavigate={onNavigate}
            />
        </aside>
    );
}
