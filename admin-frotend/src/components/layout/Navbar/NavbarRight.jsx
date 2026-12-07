

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    Sun,
    Moon,
    UserRound,
    Settings,
    LockKeyhole,
    LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import useAuth from "@/hooks/useAuth";
import { logout as logoutAdmin } from "@/store/authSlice";

export default function NavbarRight({
    notificationCount = 0,
    onNotificationsClick,
}) {
    const navigate = useNavigate();

    const user = useAuth((state) => state.user);

    const [theme, setTheme] = useState(
        () => localStorage.getItem("admin-theme") || "light"
    );

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

        localStorage.setItem("admin-theme", theme);
    }, [theme]);

    const displayName = user?.name || "Admin User";
    const email = user?.email || "";
    const avatar = user?.avatar || user?.image || "";
    const initial = displayName.charAt(0).toUpperCase();

    const toggleTheme = () => {
        setTheme((current) =>
            current === "light" ? "dark" : "light"
        );
    };

    const handleLogout = async () => {
        try {
            await logoutAdmin();
        } finally {
            navigate("/login", { replace: true });
        }
    };

    return (
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">

            {/* Theme Toggle */}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                aria-label="Toggle theme"
            >
                {theme === "light" ? (
                    <Moon className="size-5" />
                ) : (
                    <Sun className="size-5" />
                )}
            </Button>

            {/* Notifications */}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                className="relative"
                onClick={onNotificationsClick}
                aria-label="Notifications"
            >
                <Bell className="size-5" />

                {notificationCount > 0 && (
                    <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-white">
                        {notificationCount > 99
                            ? "99+"
                            : notificationCount}
                    </span>
                )}
            </Button>

            <div className="mx-1 hidden h-7 w-px bg-border sm:block" />

            {/* User Profile Dropdown */}
            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button
                            type="button"
                            variant="ghost"
                            className="h-auto gap-2 px-2 py-1.5"
                        />
                    }
                >
                    <Avatar className="size-9">
                        <AvatarImage
                            src={avatar}
                            alt={displayName}
                        />
                        <AvatarFallback>
                            {initial}
                        </AvatarFallback>
                    </Avatar>

                    <div className="hidden max-w-32 text-left sm:block">
                        <p className="truncate text-sm font-medium">
                            {displayName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                            {email}
                        </p>
                    </div>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-60">

                    {/* Important: Group wrapper */}
                    <DropdownMenuGroup>
                        <DropdownMenuLabel className="font-normal">
                            <p className="text-sm font-semibold">
                                {displayName}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                {email}
                            </p>
                        </DropdownMenuLabel>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        onClick={() => navigate("/profile")}
                    >
                        <UserRound className="mr-2 size-4" />
                        My Profile
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => navigate("/settings")}
                    >
                        <Settings className="mr-2 size-4" />
                        Account Settings
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onClick={() => navigate("/change-password")}
                    >
                        <LockKeyhole className="mr-2 size-4" />
                        Change Password
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                        onClick={handleLogout}
                        className="text-destructive focus:text-destructive"
                    >
                        <LogOut className="mr-2 size-4" />
                        Logout
                    </DropdownMenuItem>

                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
