
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Download,
    Trash2,
    UserRound,
    BriefcaseBusiness,
    FileText,
    MapPin,
    CalendarDays,
    Mail,
    Phone,
    RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
    getJobApplicationById,
    updateJobApplicationStatus,
    updateJobApplicationNotes,
    getJobApplicationResume,
    deleteJobApplication,
} from "@/services/jobApplicationService";

const STATUS_OPTIONS = [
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

const getPayload = (response) => {
    const body = response?.data ?? response;
    return body?.data ?? body;
};

const formatDate = (date) => {
    if (!date) return "—";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(new Date(date));
};

const formatStatus = (status = "") =>
    status
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

function DetailItem({ icon: Icon, label, value }) {
    return (
        <div className="flex gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-4 w-4 text-muted-foreground" />
            </div>

            <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="break-words text-sm font-medium">
                    {value || "—"}
                </p>
            </div>
        </div>
    );
}

export default function ApplicationDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [application, setApplication] = useState(null);
    const [status, setStatus] = useState("new");
    const [adminNotes, setAdminNotes] = useState("");

    const [loading, setLoading] = useState(true);
    const [savingStatus, setSavingStatus] = useState(false);
    const [savingNotes, setSavingNotes] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const fetchApplication = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getJobApplicationById(id);
                const data = getPayload(response);

                const item = data?.application ?? data;

                if (!item?._id && !item?.applicantName) {
                    throw new Error("Application not found.");
                }

                setApplication(item);
                setStatus(item.status || "new");
                setAdminNotes(item.adminNotes || "");
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Failed to load application."
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchApplication();
    }, [id]);

    const handleStatusSave = async () => {
        try {
            setSavingStatus(true);
            setError("");
            setSuccess("");

            const response = await updateJobApplicationStatus(id, status);
            const updated = getPayload(response);

            if (updated?.application) {
                setApplication((current) => ({
                    ...current,
                    ...updated.application,
                }));
            } else if (updated?.status) {
                setApplication((current) => ({
                    ...current,
                    status: updated.status,
                }));
            } else {
                setApplication((current) => ({
                    ...current,
                    status,
                }));
            }

            setSuccess("Application status updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update application status."
            );
        } finally {
            setSavingStatus(false);
        }
    };

    const handleNotesSave = async () => {
        try {
            setSavingNotes(true);
            setError("");
            setSuccess("");

            await updateJobApplicationNotes(id, adminNotes);

            setApplication((current) => ({
                ...current,
                adminNotes,
            }));

            setSuccess("Admin notes saved successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save admin notes."
            );
        } finally {
            setSavingNotes(false);
        }
    };

    const handleResumeDownload = async () => {
        try {
            setDownloading(true);
            setError("");

            const response = await getJobApplicationResume(id);
            const data = getPayload(response);

            if (!data?.downloadUrl) {
                throw new Error("Resume download link not found.");
            }

            const link = document.createElement("a");
            link.href = data.downloadUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.download = data.originalName || "resume";
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to download resume."
            );
        } finally {
            setDownloading(false);
        }
    };

    const handleDelete = async () => {
        const confirmed = window.confirm(
            `Delete application from ${application?.applicantName}? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setDeleting(true);
            setError("");

            await deleteJobApplication(id);
            navigate("/careers/applications", {
                replace: true,
                state: {
                    success: "Application deleted successfully.",
                },
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete application."
            );
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-muted-foreground">
                <RefreshCw className="h-4 w-4 animate-spin" />
                Loading application...
            </div>
        );
    }

    if (!application) {
        return (
            <div className="space-y-4">
                <p className="text-sm text-destructive">
                    {error || "Application not found."}
                </p>

                <Button
                    nativeButton={false}
                    render={<Link to="/careers/applications" />}
                    variant="outline"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Applications
                </Button>
            </div>
        );
    }

    const job = application.jobId;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Button
                        nativeButton={false}
                        render={<Link to="/careers/applications" />}
                        variant="ghost"
                        className="-ml-3 mb-2"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Applications
                    </Button>

                    <h1 className="text-2xl font-semibold tracking-tight">
                        Application Details
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Review candidate information and application status.
                    </p>
                </div>

                <Button
                    type="button"
                    variant="destructive"
                    onClick={handleDelete}
                    disabled={deleting}
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    {deleting ? "Deleting..." : "Delete Application"}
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

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Content */}
                <div className="space-y-6 lg:col-span-2">
                    {/* Applicant Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <UserRound className="h-5 w-5" />
                                Applicant Information
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="grid gap-6 sm:grid-cols-2">
                            <DetailItem
                                icon={UserRound}
                                label="Full Name"
                                value={application.applicantName}
                            />

                            <DetailItem
                                icon={Mail}
                                label="Email Address"
                                value={application.email}
                            />

                            <DetailItem
                                icon={Phone}
                                label="Phone Number"
                                value={application.phone}
                            />

                            <DetailItem
                                icon={MapPin}
                                label="Current Location"
                                value={application.currentLocation}
                            />

                            <DetailItem
                                icon={BriefcaseBusiness}
                                label="Experience"
                                value={application.experience}
                            />

                            <DetailItem
                                icon={CalendarDays}
                                label="Applied On"
                                value={formatDate(application.createdAt)}
                            />
                        </CardContent>
                    </Card>

                    {/* Job Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <BriefcaseBusiness className="h-5 w-5" />
                                Job Information
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Applied Position
                                </p>
                                <p className="mt-1 font-semibold">
                                    {job?.title || "Job unavailable"}
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <DetailItem
                                    icon={BriefcaseBusiness}
                                    label="Department"
                                    value={job?.department}
                                />

                                <DetailItem
                                    icon={MapPin}
                                    label="Job Location"
                                    value={job?.location}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Cover Letter */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Cover Letter
                            </CardTitle>
                        </CardHeader>

                        <CardContent>
                            <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                                {application.coverLetter ||
                                    "No cover letter provided."}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Resume */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <FileText className="h-5 w-5" />
                                Resume
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-medium">
                                    {application.resume?.originalName ||
                                        "Resume file"}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {application.resume?.format?.toUpperCase() ||
                                        "Document"}
                                </p>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleResumeDownload}
                                disabled={downloading}
                            >
                                <Download className="mr-2 h-4 w-4" />
                                {downloading
                                    ? "Preparing..."
                                    : "Download Resume"}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Application Status
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div>
                                <p className="mb-2 text-xs text-muted-foreground">
                                    Current Status
                                </p>

                                <Badge
                                    className={
                                        STATUS_STYLES[application.status] ||
                                        "bg-muted text-foreground"
                                    }
                                >
                                    {formatStatus(application.status)}
                                </Badge>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">
                                    Change Status
                                </label>

                                <Select
                                    value={status}
                                    onValueChange={setStatus}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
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

                            <Button
                                type="button"
                                className="w-full"
                                onClick={handleStatusSave}
                                disabled={
                                    savingStatus ||
                                    status === application.status
                                }
                            >
                                {savingStatus
                                    ? "Saving..."
                                    : "Update Status"}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Admin Notes */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Internal Admin Notes
                            </CardTitle>
                            <p className="text-xs text-muted-foreground">
                                These notes are only visible to admins.
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            <Textarea
                                value={adminNotes}
                                onChange={(event) =>
                                    setAdminNotes(event.target.value)
                                }
                                placeholder="Write internal notes about this candidate..."
                                rows={7}
                                maxLength={3000}
                            />

                            <p className="text-right text-xs text-muted-foreground">
                                {adminNotes.length}/3000
                            </p>

                            <Button
                                type="button"
                                className="w-full"
                                variant="outline"
                                onClick={handleNotesSave}
                                disabled={savingNotes}
                            >
                                {savingNotes ? "Saving..." : "Save Notes"}
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
