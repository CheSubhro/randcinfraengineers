
import { useCallback, useEffect, useState } from "react";
import {
    UserRound,
    Mail,
    ShieldCheck,
    CalendarDays,
    Clock3,
    RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import useAuth from "@/hooks/useAuth";
import { fetchAdminProfile } from "@/store/authSlice";

const formatDate = (value) => {
    if (!value) return "Not available";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Not available";
    }

    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const formatRole = (role) => {
    if (!role) return "Administrator";

    return role
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

export default function Profile() {
    
    const user = useAuth((state) => state.user);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    
    const loadProfile = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            await fetchAdminProfile();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load profile information."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProfile();
    }, [loadProfile]);

    const displayName = user?.name || "Admin User";
    const initial = displayName.charAt(0).toUpperCase();

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        My Profile
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        View your administrator account information.
                    </p>
                </div>

                <Button
                    variant="outline"
                    onClick={loadProfile}
                    disabled={loading}
                >
                    <RefreshCw
                        className={`mr-2 size-4 ${loading ? "animate-spin" : ""}`}
                    />
                    Refresh Profile
                </Button>
            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                    {error}
                </div>
            )}

            {/* Profile Overview */}
            <Card>
                <CardContent className="p-6 sm:p-8">
                    <div className="flex flex-col items-center gap-5 sm:flex-row">
                        <Avatar className="size-24 border-4 border-slate-100">
                            <AvatarFallback className="bg-slate-800 text-3xl font-bold text-white">
                                {initial}
                            </AvatarFallback>
                        </Avatar>

                        <div className="text-center sm:text-left">
                            <h2 className="text-xl font-bold text-slate-900">
                                {loading && !user ? "Loading..." : displayName}
                            </h2>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {user?.email || "Email not available"}
                            </p>

                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                                <ShieldCheck className="size-4" />
                                {formatRole(user?.role)}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Account Information */}
            <Card>
                <CardHeader>
                    <CardTitle>Account Information</CardTitle>
                    <CardDescription>
                        Your registered administrator details.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="space-y-5">

                        <div className="flex items-start gap-4">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                <UserRound className="size-5 text-slate-700" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Full Name
                                </p>
                                <p className="mt-1 break-words text-sm font-semibold text-slate-900">
                                    {user?.name || "Not available"}
                                </p>
                            </div>
                        </div>

                        <Separator />

                        <div className="flex items-start gap-4">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                <Mail className="size-5 text-slate-700" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Email Address
                                </p>
                                <p className="mt-1 break-all text-sm font-semibold text-slate-900">
                                    {user?.email || "Not available"}
                                </p>
                            </div>
                        </div>

                        <Separator />

                        <div className="flex items-start gap-4">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                <ShieldCheck className="size-5 text-slate-700" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Account Role
                                </p>
                                <p className="mt-1 text-sm font-semibold text-slate-900">
                                    {formatRole(user?.role)}
                                </p>
                            </div>
                        </div>

                        <Separator />

                        <div className="flex items-start gap-4">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                <CalendarDays className="size-5 text-slate-700" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Account Created
                                </p>
                                <p className="mt-1 text-sm font-semibold text-slate-900">
                                    {formatDate(user?.createdAt)}
                                </p>
                            </div>
                        </div>

                        <Separator />

                        <div className="flex items-start gap-4">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                <Clock3 className="size-5 text-slate-700" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    Last Login
                                </p>
                                <p className="mt-1 text-sm font-semibold text-slate-900">
                                    {formatDate(user?.lastLoginAt)}
                                </p>
                            </div>
                        </div>

                    </div>
                </CardContent>
            </Card>

            <p className="text-center text-xs text-muted-foreground">
                Your administrator profile information is managed securely.
            </p>
        </div>
    );
}
