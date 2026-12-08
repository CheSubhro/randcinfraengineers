import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    FileText,
    FilePlus2,
    List,
    FolderTree,
    Tags,
    Image as ImageIcon,
    MessageSquare,
    Mail,
    FileCode2,
    Navigation,
    Briefcase,
    FileUser,
    ClipboardList,
    LineChart,
    Settings,
    UserRound,
    ChevronDown,
} from "lucide-react";

import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
    {
        label: "Content",
        items: [
            {
                title: "Dashboard",
                path: "/dashboard",
                icon: LayoutDashboard,
                end: true,
            },
            {
                title: "Posts",
                path: "/posts",
                icon: FileText,
                children: [
                    {
                        title: "All Posts",
                        path: "/posts",
                        icon: List,
                        end: true,
                    },
                    {
                        title: "Add New Post",
                        path: "/posts/new",
                        icon: FilePlus2,
                    },
                ],
            },
            {
                title: "Categories",
                path: "/categories",
                icon: FolderTree,
            },
            {
                title: "Tags",
                path: "/tags",
                icon: Tags,
            },
            {
                title: "Media Library",
                path: "/media",
                icon: ImageIcon,
            },
        ],
    },
    {
        label: "Audience & Site",
        items: [
            {
                title: "Comments",
                path: "/comments",
                icon: MessageSquare,
            },
            {
                title: "Subscribers",
                path: "/subscribers",
                icon: Mail,
            },
            {
                title: "Careers",
                path: "/careers",
                icon: Briefcase,
                children: [
                    {
                        title: "Applications",
                        path: "/careers/applications",
                        icon: FileUser,
                        end: true,
                    },
                    {
                        title: "Job Openings",
                        path: "/careers/jobs",
                        icon: ClipboardList,
                    },
                ],
            },
            {
                title: "Pages",
                path: "/pages",
                icon: FileCode2,
            },
            {
                title: "Menus",
                path: "/menus",
                icon: Navigation,
            },
        ],
    },
    {
        label: "System",
        items: [
            {
                title: "SEO & Analytics",
                path: "/seo-analytics",
                icon: LineChart,
            },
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
        ],
    },
];

export default function SidebarMenu({
    collapsed = false,
    onNavigate,
}) {
    const location = useLocation();
    const [openMenus, setOpenMenus] = useState({});

    const toggleMenu = (title) => {
        setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
    };

    const isParentActive = (item) =>
        item.children?.some((child) => location.pathname.startsWith(child.path)) ||
        location.pathname.startsWith(item.path);

    const baseLinkClass = (isActive) =>
        cn(
            "flex h-9 items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium transition-colors",
            isActive
                ? "bg-slate-800 text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-200/80 hover:text-slate-950",
            collapsed && "justify-center px-0"
        );

    const renderSingleLink = (item) => {
        const Icon = item.icon;

        return (
            <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onNavigate}
                title={collapsed ? item.title : undefined}
                className={({ isActive }) => baseLinkClass(isActive)}
            >
                <Icon className="size-[18px] shrink-0" />
                {!collapsed && <span className="truncate">{item.title}</span>}
            </NavLink>
        );
    };

    return (
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
            {NAV_SECTIONS.map((section) => (
                <div key={section.label} className="space-y-1">
                    {!collapsed && (
                        <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            {section.label}
                        </p>
                    )}

                    {section.items.map((item) => {
                        if (!item.children) {
                            return renderSingleLink(item);
                        }

                        const Icon = item.icon;
                        const active = isParentActive(item);
                        const isOpen = openMenus[item.title] ?? active;

                        return (
                            <div key={item.title} className="space-y-1">
                                {collapsed ? (
                                    <Link
                                        to={item.path}
                                        title={item.title}
                                        onClick={onNavigate}
                                        className={baseLinkClass(active)}
                                    >
                                        <Icon className="size-[18px]" />
                                    </Link>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => toggleMenu(item.title)}
                                        className={cn(
                                            "flex h-9 w-full items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium transition-colors",
                                            active
                                                ? "bg-slate-200/70 text-slate-950"
                                                : "text-slate-700 hover:bg-slate-200/80 hover:text-slate-950"
                                        )}
                                    >
                                        <Icon className="size-[18px] shrink-0" />
                                        <span className="flex-1 truncate text-left">
                                            {item.title}
                                        </span>
                                        <ChevronDown
                                            className={cn(
                                                "size-4 text-slate-500 transition-transform duration-200",
                                                isOpen && "rotate-180"
                                            )}
                                        />
                                    </button>
                                )}

                                {!collapsed && isOpen && (
                                    <div className="ml-4 space-y-1 border-l border-slate-300 pl-3">
                                        {item.children.map((child) => {
                                            const ChildIcon = child.icon;

                                            return (
                                                <NavLink
                                                    key={child.path}
                                                    to={child.path}
                                                    end={child.end}
                                                    onClick={onNavigate}
                                                    className={({ isActive }) =>
                                                        cn(
                                                            "flex h-8 items-center gap-2.5 rounded-md px-2.5 text-[13px] font-medium transition-colors",
                                                            isActive
                                                                ? "bg-slate-800 text-white"
                                                                : "text-slate-600 hover:bg-slate-200/80 hover:text-slate-950"
                                                        )
                                                    }
                                                >
                                                    <ChildIcon className="size-3.5 shrink-0" />
                                                    <span className="truncate">{child.title}</span>
                                                </NavLink>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            ))}
        </nav>
    );
}