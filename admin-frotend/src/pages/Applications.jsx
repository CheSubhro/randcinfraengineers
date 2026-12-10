import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Eye,
    Search,
    Trash2,
    RefreshCw,
    BriefcaseBusiness,
    UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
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
import { Badge } from "@/components/ui/badge";

import {
    getJobApplications,
    deleteJobApplication,
} from "@/services/jobApplicationService";

const STATUS_OPTIONS = [
    { value: "all", label: "All Applications" },
    { value: "new", label: "New" },
    { value: "under-review", label: "Under Review" },
    { value: "shortlisted", label: "Shortlisted" },
    { value: "rejected", label: "Rejected" },
    { value: "selected", label: "Selected" },
];

const STATUS_STYLES = {
    new: "bg-blue-100 text-blue-700 hover:bg-blue-100",
    "under-review": "bg-amber-100 text-amber-700 hover:bg-amber-100",
    shortlisted: "bg-purple-100 text-purple-700 hover:bg-purple-100",
    rejected: "bg-red-100 text-red-700 hover:bg-red-100",
    selected: "bg-green-100 text-green-700 hover:bg-green-100",
};

const formatDate = (date) => {
    if (!date) return "—";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
};

const formatStatus = (status = "") =>
    status
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

const getPayload = (response) => {
    const body = response?.data ?? response;
    return body?.data ?? body;
};

const getApplicationId = (application) => application?._id ?? application?.id;

export default function Applications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
    });

    const fetchApplications = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: 10,
                ...(search.trim() && { search: search.trim() }),
                ...(status !== "all" && { status }),
            };

            const response = await getJobApplications(params);
            const payload = getPayload(response);

            const list = Array.isArray(payload)
                ? payload
                : payload?.applications ?? [];

            setApplications(list);

            setPagination(
                response?.pagination ??
                payload?.pagination ?? {
                    page,
                    limit: 10,
                    total: list.length,
                    totalPages: 1,
                }
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load applications."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, status]);

    useEffect(() => {
        fetchApplications();
    }, [fetchApplications]);

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value) => {
        setStatus(value);
        setPage(1);
    };

    const handleDelete = async (application) => {
        const applicationId = getApplicationId(application);
        const confirmed = window.confirm(
            `Delete application from ${application.applicantName}? This action cannot be undone.`
        );

        if (!confirmed || !applicationId) return;

        try {
            setActionLoading(applicationId);
            setError("");
            setSuccess("");

            await deleteJobApplication(applicationId);

            setSuccess("Application deleted successfully.");

            if (applications.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                await fetchApplications();
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete application."
            );
        } finally {
            setActionLoading("");
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Job Applications
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Review and manage candidate applications.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    onClick={fetchApplications}
                    disabled={loading}
                >
                    <RefreshCw
                        className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`}
                    />
                    Refresh
                </Button>
            </div>

            {/* Alerts */}
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                    {success}
                </div>
            )}

            {/* Applications Table */}
            <Card>
                <CardHeader className="space-y-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <CardTitle className="text-base">
                            All Applications
                        </CardTitle>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative sm:w-64">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Search applicants..."
                                    value={search}
                                    onChange={(event) =>
                                        handleSearch(event.target.value)
                                    }
                                    className="pl-9"
                                />
                            </div>

                            <Select
                                value={status}
                                onValueChange={handleStatusChange}
                            >
                                <SelectTrigger className="sm:w-48">
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>

                                <SelectContent>
                                    {STATUS_OPTIONS.map((option) => (
                                        <SelectItem
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <p className="text-sm text-muted-foreground">
                        Total applications:{" "}
                        <span className="font-semibold text-foreground">
                            {pagination.total ?? 0}
                        </span>
                    </p>
                </CardHeader>

                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Applicant</TableHead>
                                    <TableHead>Job Position</TableHead>
                                    <TableHead>Applied On</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">
                                        Actions
                                    </TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="h-32 text-center text-muted-foreground"
                                        >
                                            Loading applications...
                                        </TableCell>
                                    </TableRow>
                                ) : applications.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="h-32 text-center"
                                        >
                                            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                                <BriefcaseBusiness className="h-8 w-8" />
                                                <p>No applications found.</p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    applications.map((application, index) => {
                                        const applicationId = getApplicationId(application);
                                        const rowKey =
                                            applicationId ??
                                            `${application.email ?? "app"}-${index}`;

                                        return (
                                            <TableRow key={rowKey}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted">
                                                            <UserRound className="h-4 w-4 text-muted-foreground" />
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="font-medium">
                                                                {application.applicantName}
                                                            </p>
                                                            <p className="max-w-52 truncate text-xs text-muted-foreground">
                                                                {application.email}
                                                            </p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {application.phone}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </TableCell>

                                                <TableCell>
                                                    <p className="max-w-52 truncate font-medium">
                                                        {application.jobId?.title || "Job unavailable"}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {application.jobId?.department || ""}
                                                    </p>
                                                </TableCell>

                                                <TableCell className="whitespace-nowrap text-sm">
                                                    {formatDate(application.createdAt)}
                                                </TableCell>

                                                <TableCell>
                                                    <Badge
                                                        className={
                                                            STATUS_STYLES[application.status] ||
                                                            "bg-muted text-foreground"
                                                        }
                                                    >
                                                        {formatStatus(application.status)}
                                                    </Badge>
                                                </TableCell>

                                                <TableCell>
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            nativeButton={false}
                                                            render={
                                                                <Link
                                                                    to={`/careers/applications/${applicationId}`}
                                                                />
                                                            }
                                                            size="icon"
                                                            variant="outline"
                                                            title="View application"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </Button>

                                                        <Button
                                                            type="button"
                                                            size="icon"
                                                            variant="outline"
                                                            className="text-destructive hover:text-destructive"
                                                            title="Delete application"
                                                            disabled={
                                                                actionLoading === applicationId
                                                            }
                                                            onClick={() =>
                                                                handleDelete(application)
                                                            }
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    <div className="mt-5 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Page {pagination.page ?? page} of{" "}
                            {pagination.totalPages ?? 1}
                        </p>

                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={loading || page <= 1}
                                onClick={() =>
                                    setPage((current) => current - 1)
                                }
                            >
                                Previous
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={
                                    loading ||
                                    page >= (pagination.totalPages ?? 1)
                                }
                                onClick={() =>
                                    setPage((current) => current + 1)
                                }
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}