
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    ChartColumn,
    Settings,
    UserRound,
    ChevronDown,
    Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

const MENU_ITEMS = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Users Management",
        path: "/users",
        icon: Users,
        children: [
            {
                title: "All Users",
                path: "/users",
                icon: Users,
            },
        ],
    },
    {
        title: "Reports",
        path: "/reports",
        icon: ChartColumn,
    },
];

const PREFERENCE_ITEMS = [
    {
        title: "Settings",
        path: "/settings",
        icon: Settings,
    },
    {
        title: "My Profile",
        path: "/profile",
        icon: UserRound,
    },
];

export default function SidebarMenu({
    collapsed = false,
    mobile = false,
    onNavigate,
}) {
    const location = useLocation();
    const [usersOpen, setUsersOpen] = useState(false);

    const isUsersActive = location.pathname.startsWith("/users");

    const linkClass = (isActive) =>
        cn(
            "flex h-10 items-center gap-3 rounded-lg px-3 text-[14px] font-medium transition-colors",
            isActive
                ? "bg-slate-700 text-white"
                : "text-slate-800 hover:bg-slate-300 hover:text-slate-950",
            collapsed && "justify-center px-0"
        );

    const renderLink = (item) => {
        const Icon = item.icon;

        return (
            <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={onNavigate}
                title={collapsed ? item.title : undefined}
                className={({ isActive }) => linkClass(isActive)}
            >
                <Icon className="size-[18px] shrink-0" />
                {!collapsed && <span>{item.title}</span>}
            </NavLink>
        );
    };

    return (
        <div className="flex-1 space-y-6 overflow-y-auto px-3 py-3">

            {/* Main Navigation */}
            <div className="space-y-1">
                {MENU_ITEMS.map((item) => {
                    if (item.children) {
                        const Icon = item.icon;

                        return (
                            <div key={item.title} className="space-y-1">

                                {/* Collapsed Users Menu */}
                                {collapsed ? (
                                    <Link
                                        to={item.path}
                                        title={item.title}
                                        onClick={onNavigate}
                                        className={cn(
                                            "flex h-10 items-center justify-center rounded-lg transition-colors",
                                            isUsersActive
                                                ? "bg-slate-700 text-white"
                                                : "text-slate-800 hover:bg-slate-300 hover:text-slate-950"
                                        )}
                                    >
                                        <Icon className="size-[18px]" />
                                    </Link>
                                ) : (
                                    /* Expanded Users Menu */
                                    <button
                                        type="button"
                                        onClick={() => setUsersOpen((current) => !current)}
                                        className={cn(
                                            "flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[14px] font-medium transition-colors",
                                            isUsersActive
                                                ? "text-slate-900"
                                                : "text-slate-800 hover:bg-slate-300 hover:text-slate-950"
                                        )}
                                    >
                                        <Icon className="size-[18px] shrink-0" />

                                        <span className="flex-1 text-left">
                                            {item.title}
                                        </span>

                                        <ChevronDown
                                            className={cn(
                                                "size-4 transition-transform",
                                                (usersOpen || isUsersActive) && "rotate-180"
                                            )}
                                        />
                                    </button>
                                )}

                                {/* Users Submenu */}
                                {!collapsed && (usersOpen || isUsersActive) && (
                                    <div className="ml-5 space-y-1 border-l border-slate-400 pl-3">
                                        {item.children.map((child) => {
                                            const ChildIcon = child.icon;

                                            return (
                                                <NavLink
                                                    key={child.path}
                                                    to={child.path}
                                                    end
                                                    onClick={onNavigate}
                                                    className={({ isActive }) =>
                                                        cn(
                                                            "flex h-9 items-center gap-2 rounded-md px-3 text-[13px] font-medium transition-colors",
                                                            isActive
                                                                ? "bg-slate-700 text-white"
                                                                : "text-slate-700 hover:bg-slate-300 hover:text-slate-950"
                                                        )
                                                    }
                                                >
                                                    <ChildIcon className="size-4 shrink-0" />
                                                    <span>{child.title}</span>
                                                </NavLink>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    }

                    return renderLink(item);
                })}
            </div>

            {/* Preferences */}
            <div className="space-y-2">
                {!collapsed && (
                    <p className="px-2 text-[13px] font-semibold uppercase tracking-wider text-slate-600">
                        Preferences
                    </p>
                )}

                {PREFERENCE_ITEMS.map(renderLink)}
            </div>
        </div>
    );
}
