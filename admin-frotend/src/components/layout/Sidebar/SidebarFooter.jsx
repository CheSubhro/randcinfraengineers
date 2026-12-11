

import { Link } from "react-router-dom";
import { CircleHelp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SidebarFooter({
    collapsed = false,
    onNavigate,
}) {
    return (
        <div className="border-t border-slate-200 p-3">
            <Link
                to="/help-support"
                onClick={onNavigate}
                title={collapsed ? "Help & Support" : undefined}
                className={cn(
                    "flex h-10 items-center gap-3 rounded-lg px-3 text-[14px] font-medium text-slate-700 transition-colors hover:bg-slate-200 hover:text-slate-950",
                    collapsed && "justify-center px-0"
                )}
            >
                <CircleHelp className="size-5 shrink-0" />
                {!collapsed && <span>Help & Support</span>}
            </Link>
        </div>
    );
}
