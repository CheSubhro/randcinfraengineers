
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    BriefcaseBusiness,
    Plus,
    Search,
    RefreshCw,
    Pencil,
    Trash2,
    Eye,
    XCircle,
    MapPin,
    CalendarDays,
    Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import {
    getJobOpenings,
    publishJobOpening,
    closeJobOpening,
    deleteJobOpening,
} from "@/services/jobOpeningService";

const STATUS_OPTIONS = [
    { label: "All Status", value: "" },
    { label: "Draft", value: "draft" },
    { label: "Published", value: "published" },
    { label: "Closed", value: "closed" },
];

const EMPLOYMENT_OPTIONS = [
    { label: "All Types", value: "" },
    { label: "Full Time", value: "full-time" },
    { label: "Part Time", value: "part-time" },
    { label: "Contract", value: "contract" },
    { label: "Internship", value: "internship" },
    { label: "Temporary", value: "temporary" },
];

const STATUS_STYLES = {
    draft: "bg-slate-100 text-slate-700",
    published: "bg-emerald-100 text-emerald-700",
    closed: "bg-red-100 text-red-700",
};

const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
};

const formatEmploymentType = (value) => {
    if (!value) return "-";

    return value
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

export default function JobOpenings() {


    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [employmentType, setEmploymentType] = useState("");

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
    });

    const fetchJobs = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const result = await getJobOpenings({
                page,
                limit: 10,
                search: search.trim() || undefined,
                status: status || undefined,
                employmentType: employmentType || undefined,
            });

            const payload = result?.data ?? result;

            const jobList = (Array.isArray(payload)
                ? payload
                : payload?.jobs ?? []
            ).map((job) => ({
                ...job,
                _id: job._id || job.id,
            }));

            setJobs(jobList);

            setPagination(
                result?.pagination ??
                payload?.pagination ?? {
                    page: 1,
                    limit: 10,
                    total: jobList.length,
                    totalPages: 1,
                }
            );
        } catch (err) {
            setJobs([]);
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load job openings."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, status, employmentType]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchJobs();
        }, 300);

        return () => clearTimeout(timer);
    }, [fetchJobs]);

    const handleFilterChange = (setter) => (event) => {
        setter(event.target.value);
        setPage(1);
    };

    const handleAction = async (id, action, actionName) => {
        setError("");
        setSuccess("");
        setActionLoading(`${id}-${actionName}`);

        try {
            await action(id);

            setSuccess(`${actionName} completed successfully.`);
            await fetchJobs();
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                `Failed to ${actionName.toLowerCase()}.`
            );
        } finally {
            setActionLoading("");
        }
    };

    const handleDelete = async (job) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${job.title}"?`
        );

        if (!confirmed) return;

        await handleAction(
            job._id,
            deleteJobOpening,
            "Delete"
        );
    };

    const handlePublish = async (job) => {
        await handleAction(
            job._id,
            publishJobOpening,
            "Publish"
        );
    };

    const handleClose = async (job) => {
        const confirmed = window.confirm(
            `Are you sure you want to close "${job.title}"?`
        );

        if (!confirmed) return;

        await handleAction(
            job._id,
            closeJobOpening,
            "Close"
        );
    };

    const totalPages = Math.max(
        1,
        pagination.totalPages || 1
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <BriefcaseBusiness className="h-6 w-6 text-primary" />

                        <h1 className="text-2xl font-semibold tracking-tight">
                            Job Openings
                        </h1>
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage vacancies and recruitment opportunities.
                    </p>
                </div>

                <Button
                    type="button"
                    onClick={() => navigate("/careers/jobs/new")}
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Create Job
                </Button>
            </div>

            {/* Notifications */}
            {error && (
                <div className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={() => setError("")}
                        aria-label="Dismiss error"
                    >
                        <XCircle className="h-4 w-4" />
                    </button>
                </div>
            )}

            {success && (
                <div className="flex items-start justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    <p>{success}</p>

                    <button
                        type="button"
                        onClick={() => setSuccess("")}
                        aria-label="Dismiss success"
                    >
                        <XCircle className="h-4 w-4" />
                    </button>
                </div>
            )}

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                value={search}
                                onChange={handleFilterChange(setSearch)}
                                placeholder="Search job title..."
                                className="pl-9"
                            />
                        </div>

                        <select
                            value={status}
                            onChange={handleFilterChange(setStatus)}
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                        >
                            {STATUS_OPTIONS.map((option) => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        <select
                            value={employmentType}
                            onChange={handleFilterChange(setEmploymentType)}
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                        >
                            {EMPLOYMENT_OPTIONS.map((option) => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={fetchJobs}
                            disabled={loading}
                        >
                            <RefreshCw
                                className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""
                                    }`}
                            />
                            Refresh
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Job Table */}
            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Job Details</TableHead>
                                    <TableHead>Employment</TableHead>
                                    <TableHead>Vacancies</TableHead>
                                    <TableHead>Deadline</TableHead>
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
                                            colSpan={6}
                                            className="h-32 text-center text-muted-foreground"
                                        >
                                            Loading job openings...
                                        </TableCell>
                                    </TableRow>
                                ) : jobs.length === 0 ? (
                                    <TableRow>
                                        <TableCell
                                            colSpan={6}
                                            className="h-40 text-center"
                                        >
                                            <BriefcaseBusiness className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />

                                            <p className="font-medium">
                                                No job openings found
                                            </p>

                                            <p className="mt-1 text-sm text-muted-foreground">
                                                Create a new job opening to get started.
                                            </p>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    jobs.map((job) => {
                                        const busy = actionLoading.startsWith(
                                            `${job._id}-`
                                        );

                                        return (
                                            <TableRow key={job._id}>
                                                <TableCell>
                                                    <div className="min-w-[200px]">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <p className="font-medium">
                                                                {job.title}
                                                            </p>

                                                            {job.isFeatured && (
                                                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                                                                    Featured
                                                                </span>
                                                            )}
                                                        </div>

                                                        <p className="mt-1 text-xs text-muted-foreground">
                                                            {job.department || "General"}
                                                        </p>

                                                        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                                            <MapPin className="h-3 w-3" />
                                                            {job.location}
                                                        </p>
                                                    </div>
                                                </TableCell>

                                                <TableCell>
                                                    <span className="text-sm">
                                                        {formatEmploymentType(job.employmentType)}
                                                    </span>
                                                </TableCell>

                                                <TableCell>
                                                    <span className="flex items-center gap-1 text-sm">
                                                        <Users className="h-4 w-4 text-muted-foreground" />
                                                        {job.vacancies}
                                                    </span>
                                                </TableCell>

                                                <TableCell>
                                                    <span className="flex items-center gap-1 text-sm">
                                                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                                                        {formatDate(job.lastDate)}
                                                    </span>
                                                </TableCell>

                                                <TableCell>
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLES[job.status] ||
                                                            "bg-slate-100 text-slate-700"
                                                            }`}
                                                    >
                                                        {job.status}
                                                    </span>
                                                </TableCell>

                                                <TableCell>
                                                    <div className="flex min-w-[150px] items-center justify-end gap-1">
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            title="Edit Job"
                                                            disabled={busy}
                                                            onClick={() => {
                                                                if (!job._id) {
                                                                    setError("Job ID is missing. Please refresh the job list.");
                                                                    return;
                                                                }

                                                                navigate(`/careers/jobs/${job._id}/edit`);
                                                            }}
                                                        >
                                                            <Pencil className="h-4 w-4" />
                                                        </Button>

                                                        {job.status === "draft" && (
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                title="Publish Job"
                                                                disabled={busy}
                                                                onClick={() => handlePublish(job)}
                                                            >
                                                                <Eye className="h-4 w-4 text-emerald-600" />
                                                            </Button>
                                                        )}

                                                        {job.status === "published" && (
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                title="Close Job"
                                                                disabled={busy}
                                                                onClick={() => handleClose(job)}
                                                            >
                                                                <XCircle className="h-4 w-4 text-amber-600" />
                                                            </Button>
                                                        )}

                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            title="Delete Job"
                                                            disabled={busy}
                                                            onClick={() => handleDelete(job)}
                                                        >
                                                            <Trash2 className="h-4 w-4 text-destructive" />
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
                    <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Total {pagination.total ?? jobs.length} job openings
                        </p>

                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={page <= 1 || loading}
                                onClick={() => setPage((current) => current - 1)}
                            >
                                Previous
                            </Button>

                            <span className="text-sm text-muted-foreground">
                                Page {page} of {totalPages}
                            </span>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={page >= totalPages || loading}
                                onClick={() => setPage((current) => current + 1)}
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
