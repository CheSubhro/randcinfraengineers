
import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Search, ChevronRight } from "lucide-react";

import { Input } from "@/components/ui/input";

const LABELS = {
    dashboard: "Dashboard",
    users: "Users",
    profile: "My Profile",
    settings: "Account Settings",
    "change-password": "Change Password",
    orders: "Orders",
    notices: "Notices",
};

function formatLabel(segment) {
    return (
        LABELS[segment] ||
        segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())
    );
}

export default function NavbarCenter({ onSearch }) {
    const location = useLocation();
    const [search, setSearch] = useState("");

    const breadcrumbs = useMemo(() => {
        const segments = location.pathname.split("/").filter(Boolean);

        return segments.map((segment, index) => ({
            label: formatLabel(segment),
            path: "/" + segments.slice(0, index + 1).join("/"),
        }));
    }, [location.pathname]);

    const handleSearch = (event) => {
        event.preventDefault();

        const query = search.trim();

        if (query) {
            onSearch?.(query);
        }
    };

    return (
        <div className="hidden min-w-0 flex-1 items-center justify-between gap-6 lg:flex">
            {/* Breadcrumb */}
            <nav
                aria-label="Breadcrumb"
                className="flex min-w-0 items-center gap-2 overflow-hidden"
            >
                {breadcrumbs.map((item, index) => (
                    <div
                        key={item.path}
                        className="flex min-w-0 shrink-0 items-center gap-2"
                    >
                        {index > 0 && (
                            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                        )}

                        <span
                            className={
                                index === breadcrumbs.length - 1
                                    ? "truncate text-sm font-semibold text-foreground"
                                    : "truncate text-sm text-muted-foreground"
                            }
                        >
                            {item.label}
                        </span>
                    </div>
                ))}
            </nav>

            {/* Global Search */}
            <form onSubmit={handleSearch} className="w-full max-w-xs">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                    <Input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search anything..."
                        aria-label="Global search"
                        className="h-9 pl-9 text-sm"
                    />
                </div>
            </form>
        </div>
    );
}
