import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    BriefcaseBusiness,
    LoaderCircle,
    Plus,
    Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    createJobOpening,
    getJobOpeningById,
    updateJobOpening,
} from "@/services/jobOpeningService";

const INITIAL_FORM = {
    title: "",
    slug: "",
    department: "",
    location: "",
    employmentType: "full-time",
    experience: "",
    salaryRange: "",
    vacancies: 1,
    description: "",
    responsibilities: [""],
    requirements: [""],
    lastDate: "",
    isFeatured: false,
};

const EMPLOYMENT_TYPES = [
    { label: "Full Time", value: "full-time" },
    { label: "Part Time", value: "part-time" },
    { label: "Contract", value: "contract" },
    { label: "Internship", value: "internship" },
    { label: "Temporary", value: "temporary" },
];

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const getPayload = (response) => {
    const body = response?.data ?? response;
    return body?.data ?? body;
};

const toDateInput = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

export default function JobOpeningForm() {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [form, setForm] = useState(INITIAL_FORM);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEdit) return;

        let active = true;

        const fetchJob = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await getJobOpeningById(id);
                const job = getPayload(response);
                if (!job || !job.title) {
                    throw new Error("Job opening not found.");
                }

                if (!active) return;

                setForm({
                    title: job.title || "",
                    slug: job.slug || "",
                    department: job.department || "",
                    location: job.location || "",
                    employmentType: job.employmentType || "full-time",
                    experience: job.experience || "",
                    salaryRange: job.salaryRange || "",
                    vacancies: job.vacancies || 1,
                    description: job.description || "",
                    responsibilities:
                        job.responsibilities?.length
                            ? job.responsibilities
                            : [""],
                    requirements:
                        job.requirements?.length
                            ? job.requirements
                            : [""],
                    lastDate: toDateInput(job.lastDate),
                    isFeatured: Boolean(job.isFeatured),
                });
            } catch (err) {
                if (!active) return;

                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Failed to load job opening."
                );
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchJob();

        return () => {
            active = false;
        };
    }, [id, isEdit]);

    const updateField = (name, value) => {
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const updateListItem = (field, index, value) => {
        setForm((current) => ({
            ...current,
            [field]: current[field].map((item, itemIndex) =>
                itemIndex === index ? value : item
            ),
        }));
    };

    const addListItem = (field) => {
        setForm((current) => ({
            ...current,
            [field]: [...current[field], ""],
        }));
    };

    const removeListItem = (field, index) => {
        setForm((current) => {
            const updated = current[field].filter(
                (_, itemIndex) => itemIndex !== index
            );

            return {
                ...current,
                [field]: updated.length ? updated : [""],
            };
        });
    };

    const handleSubmit = async (event, requestedStatus) => {
        event.preventDefault();

        setError("");

        if (!form.title.trim()) {
            setError("Job title is required.");
            return;
        }

        if (!form.description.trim() || form.description.trim().length < 20) {
            setError("Description must contain at least 20 characters.");
            return;
        }

        if (!form.location.trim()) {
            setError("Job location is required.");
            return;
        }

        if (Number(form.vacancies) < 1) {
            setError("At least one vacancy is required.");
            return;
        }

        const payload = {
            ...form,
            slug: form.slug.trim() || slugify(form.title),
            vacancies: Number(form.vacancies),
            responsibilities: form.responsibilities
                .map((item) => item.trim())
                .filter(Boolean),
            requirements: form.requirements
                .map((item) => item.trim())
                .filter(Boolean),
            lastDate: form.lastDate
                ? new Date(`${form.lastDate}T00:00:00`).toISOString()
                : null,
            status: requestedStatus,
        };

        setSaving(true);

        try {
            if (isEdit) {
                await updateJobOpening(id, payload);
            } else {
                await createJobOpening(payload);
            }

            navigate("/careers/jobs", {
                replace: true,
            });
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to save job opening."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <LoaderCircle className="h-6 w-6 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="-ml-3 mb-2"
                        onClick={() => navigate("/careers/jobs")}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Job Openings
                    </Button>

                    <div className="flex items-center gap-2">
                        <BriefcaseBusiness className="h-6 w-6 text-primary" />

                        <h1 className="text-2xl font-semibold tracking-tight">
                            {isEdit ? "Edit Job Opening" : "Create Job Opening"}
                        </h1>
                    </div>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {isEdit
                            ? "Update vacancy information and recruitment details."
                            : "Add a new vacancy to your careers section."}
                    </p>
                </div>
            </div>

            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <form
                onSubmit={(event) => handleSubmit(event, "published")}
                className="space-y-6"
            >
                {/* Basic Information */}
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Information</CardTitle>
                    </CardHeader>

                    <CardContent className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="title">Job Title *</Label>
                            <Input
                                id="title"
                                value={form.title}
                                onChange={(event) =>
                                    updateField("title", event.target.value)
                                }
                                placeholder="e.g. Civil Site Engineer"
                                required
                                maxLength={150}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="slug">Slug</Label>
                            <Input
                                id="slug"
                                value={form.slug}
                                onChange={(event) =>
                                    updateField(
                                        "slug",
                                        slugify(event.target.value)
                                    )
                                }
                                placeholder="civil-site-engineer"
                            />
                            <p className="text-xs text-muted-foreground">
                                Leave empty to generate from the job title.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <Input
                                id="department"
                                value={form.department}
                                onChange={(event) =>
                                    updateField("department", event.target.value)
                                }
                                placeholder="e.g. Engineering"
                                maxLength={100}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="location">Location *</Label>
                            <Input
                                id="location"
                                value={form.location}
                                onChange={(event) =>
                                    updateField("location", event.target.value)
                                }
                                placeholder="e.g. Kolkata, West Bengal"
                                required
                                maxLength={150}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="employmentType">
                                Employment Type *
                            </Label>

                            <select
                                id="employmentType"
                                value={form.employmentType}
                                onChange={(event) =>
                                    updateField(
                                        "employmentType",
                                        event.target.value
                                    )
                                }
                                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                            >
                                {EMPLOYMENT_TYPES.map((type) => (
                                    <option
                                        key={type.value}
                                        value={type.value}
                                    >
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="experience">Experience</Label>
                            <Input
                                id="experience"
                                value={form.experience}
                                onChange={(event) =>
                                    updateField("experience", event.target.value)
                                }
                                placeholder="e.g. 2-5 Years"
                                maxLength={100}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="salaryRange">Salary Range</Label>
                            <Input
                                id="salaryRange"
                                value={form.salaryRange}
                                onChange={(event) =>
                                    updateField("salaryRange", event.target.value)
                                }
                                placeholder="e.g. ₹25,000 - ₹40,000 per month"
                                maxLength={100}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="vacancies">Number of Vacancies *</Label>
                            <Input
                                id="vacancies"
                                type="number"
                                min="1"
                                max="10000"
                                value={form.vacancies}
                                onChange={(event) =>
                                    updateField("vacancies", event.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="lastDate">
                                Application Deadline
                            </Label>
                            <Input
                                id="lastDate"
                                type="date"
                                value={form.lastDate}
                                onChange={(event) =>
                                    updateField("lastDate", event.target.value)
                                }
                            />
                            <p className="text-xs text-muted-foreground">
                                Leave empty if there is no fixed deadline.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Description */}
                <Card>
                    <CardHeader>
                        <CardTitle>Job Description *</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <Textarea
                            value={form.description}
                            onChange={(event) =>
                                updateField("description", event.target.value)
                            }
                            placeholder="Describe the role, responsibilities and purpose of this position..."
                            rows={7}
                            maxLength={10000}
                            required
                        />
                        <p className="mt-2 text-xs text-muted-foreground">
                            Minimum 20 characters.
                        </p>
                    </CardContent>
                </Card>

                {/* Responsibilities */}
                <Card>
                    <CardHeader>
                        <CardTitle>Key Responsibilities</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                        {form.responsibilities.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2"
                            >
                                <Input
                                    value={item}
                                    onChange={(event) =>
                                        updateListItem(
                                            "responsibilities",
                                            index,
                                            event.target.value
                                        )
                                    }
                                    placeholder={`Responsibility ${index + 1}`}
                                />

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                        removeListItem("responsibilities", index)
                                    }
                                    aria-label="Remove responsibility"
                                >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addListItem("responsibilities")}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Responsibility
                        </Button>
                    </CardContent>
                </Card>

                {/* Requirements */}
                <Card>
                    <CardHeader>
                        <CardTitle>Requirements & Qualifications</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-3">
                        {form.requirements.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2"
                            >
                                <Input
                                    value={item}
                                    onChange={(event) =>
                                        updateListItem(
                                            "requirements",
                                            index,
                                            event.target.value
                                        )
                                    }
                                    placeholder={`Requirement ${index + 1}`}
                                />

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                        removeListItem("requirements", index)
                                    }
                                    aria-label="Remove requirement"
                                >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))}

                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => addListItem("requirements")}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Requirement
                        </Button>
                    </CardContent>
                </Card>

                {/* Publishing Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle>Publishing Settings</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <Label htmlFor="isFeatured">
                                    Featured Job
                                </Label>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Highlight this vacancy on the public careers page.
                                </p>
                            </div>

                            <Switch
                                id="isFeatured"
                                checked={form.isFeatured}
                                onCheckedChange={(checked) =>
                                    updateField("isFeatured", checked)
                                }
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Form Actions */}
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={saving}
                        onClick={() => navigate("/careers/jobs")}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant="secondary"
                        disabled={saving}
                        onClick={(event) =>
                            handleSubmit(event, "draft")
                        }
                    >
                        {saving && (
                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Save as Draft
                    </Button>

                    <Button
                        type="submit"
                        disabled={saving}
                    >
                        {saving && (
                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        )}

                        {isEdit ? "Update & Publish" : "Publish Job"}
                    </Button>
                </div>
            </form>
        </div>
    );
}