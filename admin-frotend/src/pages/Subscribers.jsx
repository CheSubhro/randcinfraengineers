import { useEffect, useState } from "react";
import {
    Mail,
    Search,
    RefreshCw,
    Trash2,
    UserCheck,
    UserX,
    ChevronLeft,
    ChevronRight,
    Download,
} from "lucide-react";

import {
    getSubscribers,
    updateSubscriberStatus,
    deleteSubscriber,
} from "@/services/subscriberService";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const LIMIT = 10;

const getErrorMessage = (error) =>
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again.";

const formatDate = (date) => {
    if (!date) return "—";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
};

const extractSubscriberRows = (response) =>
    Array.isArray(response?.data)
        ? response.data
        : response?.data?.subscribers || [];

export default function Subscribers() {
    const [subscribers, setSubscribers] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [summary, setSummary] = useState({
        active: 0,
        unsubscribed: 0,
    });

    const [exportLoading, setExportLoading] = useState(false);

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: LIMIT,
        total: 0,
        totalPages: 1,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [actionId, setActionId] = useState(null);
    const [pendingAction, setPendingAction] = useState(null);

    const fetchSubscribers = async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: LIMIT,
                ...(search.trim() && { search: search.trim() }),
                ...(status !== "all" && { status }),
            };

            const response = await getSubscribers(params);

            // subscriberService already returns Axios response.data
            const rows = extractSubscriberRows(response);

            setSubscribers(rows);

            // Pagination is at the root level
            const pageInfo = response?.pagination || {};

            setPagination({
                page: pageInfo.page || page,
                limit: pageInfo.limit || LIMIT,
                total: pageInfo.total || 0,
                totalPages: pageInfo.totalPages || 1,
            });

            // Fetch global status counts
            try {
                const [activeResponse, unsubscribedResponse] = await Promise.all([
                    getSubscribers({ page: 1, limit: 1, status: "active" }),
                    getSubscribers({ page: 1, limit: 1, status: "unsubscribed" }),
                ]);

                setSummary({
                    active: activeResponse?.pagination?.total || 0,
                    unsubscribed: unsubscribedResponse?.pagination?.total || 0,
                });
            } catch {
                setSummary({
                    active: 0,
                    unsubscribed: 0,
                });
            }
        } catch (err) {
            setError(getErrorMessage(err));
            setSubscribers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchSubscribers();
        }, 350);

        return () => clearTimeout(timeout);
    }, [page, search, status]);

    const handleStatusChange = (subscriber) => {
        const newStatus =
            subscriber.status === "active"
                ? "unsubscribed"
                : "active";

        setPendingAction({
            type: "status",
            subscriber,
            newStatus,
        });
    };

    const handleDelete = (subscriber) => {
        setPendingAction({
            type: "delete",
            subscriber,
        });
    };

    const handleConfirmAction = async () => {
        if (!pendingAction) return;

        const { type, subscriber, newStatus } = pendingAction;

        try {
            setActionId(subscriber._id);
            setError("");
            setSuccess("");

            if (type === "status") {
                await updateSubscriberStatus(
                    subscriber._id,
                    newStatus
                );

                setSuccess(
                    newStatus === "active"
                        ? "Subscriber activated successfully."
                        : "Subscriber unsubscribed successfully."
                );
            }

            if (type === "delete") {
                await deleteSubscriber(subscriber._id);

                setSuccess("Subscriber deleted successfully.");
            }

            setPendingAction(null);

            if (type === "delete" && subscribers.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                await fetchSubscribers();
            }
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setActionId(null);
        }
    };

    const handleExportCSV = async () => {
        try {
            setExportLoading(true);
            setError("");

            const params = {
                page: 1,
                limit: 100,
                ...(search.trim() && { search: search.trim() }),
                ...(status !== "all" && { status }),
            };

            const firstResponse = await getSubscribers(params);

            const allSubscribers = [...extractSubscriberRows(firstResponse)];
            const totalPages = firstResponse?.pagination?.totalPages || 1;

            for (let currentPage = 2; currentPage <= totalPages; currentPage++) {
                const response = await getSubscribers({
                    ...params,
                    page: currentPage,
                });

                allSubscribers.push(...extractSubscriberRows(response));
            }

            if (allSubscribers.length === 0) {
                setError("No subscribers available to export.");
                return;
            }

            const columns = [
                "Name",
                "Email",
                "Status",
                "Source",
                "Subscribed At",
                "Consent At",
            ];

            const escapeCSV = (value) =>
                `"${String(value ?? "").replace(/"/g, '""')}"`;

            const rows = allSubscribers.map((subscriber) => [
                subscriber.name,
                subscriber.email,
                subscriber.status,
                subscriber.source,
                subscriber.subscribedAt,
                subscriber.consentAt,
            ]);

            const csvContent = [
                columns.map(escapeCSV).join(","),
                ...rows.map((row) => row.map(escapeCSV).join(",")),
            ].join("\n");

            const blob = new Blob(
                ["\uFEFF", csvContent],
                { type: "text/csv;charset=utf-8;" }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `subscribers-${new Date()
                .toISOString()
                .slice(0, 10)}.csv`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            URL.revokeObjectURL(url);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setExportLoading(false);
        }
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
        setSuccess("");
    };

    const handleStatusFilter = (value) => {
        setStatus(value);
        setPage(1);
        setSuccess("");
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Subscribers
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage your newsletter subscribers.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        onClick={handleExportCSV}
                        disabled={exportLoading || loading}
                    >
                        <Download className="mr-2 h-4 w-4" />
                        {exportLoading ? "Exporting..." : "Export CSV"}
                    </Button>

                    <Button
                        variant="outline"
                        onClick={fetchSubscribers}
                        disabled={loading}
                    >
                        <RefreshCw
                            className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""
                                }`}
                        />
                        Refresh
                    </Button>
                </div>
            </div>

            {/* Summary */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="rounded-lg bg-primary/10 p-3">
                            <Mail className="h-5 w-5 text-primary" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Total Subscribers
                            </p>
                            <p className="text-2xl font-semibold">
                                {pagination.total}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="rounded-lg bg-green-100 p-3">
                            <UserCheck className="h-5 w-5 text-green-700" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Active Subscribers
                            </p>
                            <p className="text-2xl font-semibold">
                                {summary.active}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="rounded-lg bg-orange-100 p-3">
                            <UserX className="h-5 w-5 text-orange-700" />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Unsubscribed
                            </p>
                            <p className="text-2xl font-semibold">
                                {summary.unsubscribed}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Subscriber Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Subscriber List</CardTitle>
                    <CardDescription>
                        View and manage newsletter subscriptions.
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    {/* Filters */}
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                value={search}
                                onChange={(event) =>
                                    handleSearchChange(event.target.value)
                                }
                                placeholder="Search by name or email..."
                                className="pl-9"
                            />
                        </div>

                        <Select
                            value={status}
                            onValueChange={handleStatusFilter}
                        >
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="all">
                                    All Subscribers
                                </SelectItem>
                                <SelectItem value="active">
                                    Active
                                </SelectItem>
                                <SelectItem value="unsubscribed">
                                    Unsubscribed
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Alerts */}
                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {success}
                        </div>
                    )}

                    {/* Table */}
                    <div className="overflow-x-auto rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Source</TableHead>
                                    <TableHead>Subscribed At</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {loading ? (
                                    Array.from({ length: 5 }).map((_, index) => (
                                        <TableRow key={index}>
                                            {Array.from({ length: 6 }).map(
                                                (_, cellIndex) => (
                                                    <TableCell key={cellIndex}>
                                                        <div className="h-4 w-full max-w-28 animate-pulse rounded bg-muted" />
                                                    </TableCell>
                                                )
                                            )}
                                        </TableRow>
                                    ))
                                ) : subscribers.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={6}
                                            className="h-32 text-center text-muted-foreground"
                                        >
                                            No subscribers found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    subscribers.map((subscriber) => (
                                        <TableRow key={subscriber._id}>
                                            <TableCell className="font-medium">
                                                {subscriber.name || "—"}
                                            </TableCell>

                                            <TableCell>
                                                {subscriber.email}
                                            </TableCell>

                                            <TableCell>
                                                <Badge
                                                    variant={
                                                        subscriber.status === "active"
                                                            ? "default"
                                                            : "secondary"
                                                    }
                                                >
                                                    {subscriber.status}
                                                </Badge>
                                            </TableCell>

                                            <TableCell className="capitalize">
                                                {subscriber.source || "website"}
                                            </TableCell>

                                            <TableCell>
                                                {formatDate(
                                                    subscriber.subscribedAt
                                                )}
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        title={
                                                            subscriber.status === "active"
                                                                ? "Unsubscribe"
                                                                : "Activate"
                                                        }
                                                        disabled={actionId === subscriber._id}
                                                        onClick={() =>
                                                            handleStatusChange(subscriber)
                                                        }
                                                    >
                                                        {subscriber.status === "active" ? (
                                                            <UserX className="h-4 w-4" />
                                                        ) : (
                                                            <UserCheck className="h-4 w-4" />
                                                        )}
                                                    </Button>

                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        title="Delete subscriber"
                                                        disabled={actionId === subscriber._id}
                                                        onClick={() =>
                                                            handleDelete(subscriber)
                                                        }
                                                    >
                                                        <Trash2 className="h-4 w-4 text-destructive" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing{" "}
                            {subscribers.length > 0
                                ? (page - 1) * LIMIT + 1
                                : 0}
                            {" "}to{" "}
                            {(page - 1) * LIMIT + subscribers.length}
                            {" "}of {pagination.total} subscribers
                        </p>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page <= 1 || loading}
                                onClick={() =>
                                    setPage((current) => current - 1)
                                }
                            >
                                <ChevronLeft className="mr-1 h-4 w-4" />
                                Previous
                            </Button>

                            <span className="text-sm text-muted-foreground">
                                Page {page} of {pagination.totalPages}
                            </span>

                            <Button
                                variant="outline"
                                size="sm"
                                disabled={
                                    page >= pagination.totalPages || loading
                                }
                                onClick={() =>
                                    setPage((current) => current + 1)
                                }
                            >
                                Next
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <AlertDialog
                open={Boolean(pendingAction)}
                onOpenChange={(open) => {
                    if (!open && !actionId) {
                        setPendingAction(null);
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {pendingAction?.type === "delete"
                                ? "Delete Subscriber?"
                                : pendingAction?.newStatus === "active"
                                    ? "Activate Subscriber?"
                                    : "Unsubscribe Subscriber?"}
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            {pendingAction?.type === "delete"
                                ? `Are you sure you want to permanently delete ${pendingAction?.subscriber?.email}? This action cannot be undone.`
                                : pendingAction?.newStatus === "active"
                                    ? `Are you sure you want to activate ${pendingAction?.subscriber?.email}?`
                                    : `Are you sure you want to unsubscribe ${pendingAction?.subscriber?.email}?`}
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={Boolean(actionId)}>
                            Cancel
                        </AlertDialogCancel>

                        <AlertDialogAction
                            disabled={Boolean(actionId)}
                            onClick={handleConfirmAction}
                            className={
                                pendingAction?.type === "delete" ||
                                    pendingAction?.newStatus === "unsubscribed"
                                    ? "bg-destructive text-white hover:bg-destructive/90"
                                    : ""
                            }
                        >
                            {actionId
                                ? "Processing..."
                                : pendingAction?.type === "delete"
                                    ? "Delete"
                                    : pendingAction?.newStatus === "active"
                                        ? "Activate"
                                        : "Unsubscribe"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}