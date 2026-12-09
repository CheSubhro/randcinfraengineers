import { useCallback, useEffect, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    Tag as TagIcon,
    RefreshCw,
    MoreHorizontal,
} from "lucide-react";

import {
    getTags,
    createTag,
    updateTag,
    deleteTag,
} from "@/services/tagService";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

const COLORS = [
    "#64748B",
    "#2563EB",
    "#16A34A",
    "#DC2626",
    "#9333EA",
    "#EA580C",
    "#0891B2",
    "#DB2777",
];

const INITIAL_FORM = {
    name: "",
    slug: "",
    description: "",
    color: "#64748B",
    isActive: true,
};

const getErrorMessage = (error) =>
    error?.response?.data?.message || "Something went wrong. Please try again.";

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

export default function Tags() {
    const [tags, setTags] = useState([]);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 1,
    });

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [pageError, setPageError] = useState("");

    const [formOpen, setFormOpen] = useState(false);
    const [editingTag, setEditingTag] = useState(null);
    const [form, setForm] = useState(INITIAL_FORM);
    const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");

    const [tagToDelete, setTagToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const loadTags = useCallback(async () => {
        try {
            setLoading(true);
            setPageError("");

            const params = {
                page: pagination.page,
                limit: pagination.limit,
            };

            if (search.trim()) params.search = search.trim();
            if (statusFilter !== "all") {
                params.isActive = statusFilter === "active";
            }

            const response = await getTags(params);

            setTags(response.data || []);
            setPagination((current) => ({
                ...current,
                ...(response.pagination || {}),
            }));
        } catch (error) {
            setPageError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    }, [pagination.page, pagination.limit, search, statusFilter]);

    useEffect(() => {
        const timer = setTimeout(() => {
            loadTags();
        }, 300);

        return () => clearTimeout(timer);
    }, [loadTags]);

    const openCreateDialog = () => {
        setEditingTag(null);
        setForm(INITIAL_FORM);
        setSlugManuallyEdited(false);
        setFormError("");
        setFormOpen(true);
    };

    const openEditDialog = (tag) => {
        setEditingTag(tag);
        setForm({
            name: tag.name || "",
            slug: tag.slug || "",
            description: tag.description || "",
            color: tag.color || "#64748B",
            isActive: tag.isActive ?? true,
        });
        setSlugManuallyEdited(true);
        setFormError("");
        setFormOpen(true);
    };

    const handleNameChange = (value) => {
        setForm((current) => ({
            ...current,
            name: value,
            ...(!slugManuallyEdited ? { slug: slugify(value) } : {}),
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (form.name.trim().length < 2) {
            setFormError("Tag name must contain at least 2 characters.");
            return;
        }

        if (form.slug.trim() && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
            setFormError("Slug can contain lowercase letters, numbers and hyphens only.");
            return;
        }

        try {
            setSaving(true);
            setFormError("");

            const payload = {
                name: form.name.trim(),
                slug: form.slug.trim(),
                description: form.description.trim(),
                color: form.color,
                isActive: form.isActive,
            };

            if (editingTag) {
                await updateTag(editingTag.id, payload);
            } else {
                await createTag(payload);
            }

            setFormOpen(false);
            setEditingTag(null);
            setForm(INITIAL_FORM);

            if (pagination.page !== 1) {
                setPagination((current) => ({ ...current, page: 1 }));
            } else {
                await loadTags();
            }
        } catch (error) {
            setFormError(getErrorMessage(error));
        } finally {
            setSaving(false);
        }
    };

    const handleToggleStatus = async (tag) => {
        try {
            setPageError("");

            await updateTag(tag.id, {
                isActive: !tag.isActive,
            });

            await loadTags();
        } catch (error) {
            setPageError(getErrorMessage(error));
        }
    };

    const handleDelete = async () => {
        if (!tagToDelete) return;

        try {
            setDeleting(true);
            setDeleteError("");

            await deleteTag(tagToDelete.id);

            setTagToDelete(null);

            if (tags.length === 1 && pagination.page > 1) {
                setPagination((current) => ({
                    ...current,
                    page: current.page - 1,
                }));
            } else {
                await loadTags();
            }
        } catch (error) {
            setDeleteError(getErrorMessage(error));
        } finally {
            setDeleting(false);
        }
    };

    const totalPages = Math.max(1, pagination.totalPages || 1);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Tags</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage tags used to organize and discover posts.
                    </p>
                </div>

                <Button onClick={openCreateDialog}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Tag
                </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="rounded-lg bg-primary/10 p-3 text-primary">
                            <TagIcon className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Total Tags</p>
                            <p className="text-2xl font-semibold tabular-nums">
                                {pagination.total}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="rounded-lg bg-emerald-500/10 p-3 text-emerald-600">
                            <TagIcon className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Active Tags</p>
                            <p className="text-2xl font-semibold tabular-nums">
                                {tags.filter((tag) => tag.isActive).length}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <CardTitle className="text-base">All Tags</CardTitle>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <div className="relative sm:w-64">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(event) => {
                                        setSearch(event.target.value);
                                        setPagination((current) => ({ ...current, page: 1 }));
                                    }}
                                    placeholder="Search tags..."
                                    className="pl-9"
                                />
                            </div>

                            <Select
                                value={statusFilter}
                                onValueChange={(value) => {
                                    setStatusFilter(value);
                                    setPagination((current) => ({ ...current, page: 1 }));
                                }}
                            >
                                <SelectTrigger className="sm:w-36">
                                    <SelectValue placeholder="All statuses" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All statuses</SelectItem>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="inactive">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {pageError && (
                        <div className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                            {pageError}
                        </div>
                    )}

                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Tag</TableHead>
                                    <TableHead>Slug</TableHead>
                                    <TableHead>Posts</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-28 text-center text-muted-foreground">
                                            <RefreshCw className="mr-2 inline h-4 w-4 animate-spin" />
                                            Loading tags...
                                        </TableCell>
                                    </TableRow>
                                ) : tags.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-28 text-center text-muted-foreground">
                                            No tags found.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    tags.map((tag) => (
                                        <TableRow key={tag.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <span
                                                        className="h-3 w-3 shrink-0 rounded-full"
                                                        style={{ backgroundColor: tag.color || "#64748B" }}
                                                    />
                                                    <div>
                                                        <p className="font-medium">{tag.name}</p>
                                                        {tag.description && (
                                                            <p className="mt-0.5 max-w-xs truncate text-xs text-muted-foreground">
                                                                {tag.description}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </TableCell>

                                            <TableCell className="text-sm text-muted-foreground">
                                                {tag.slug}
                                            </TableCell>

                                            <TableCell>
                                                <span className="font-medium tabular-nums">
                                                    {tag.postCount || 0}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                <Badge variant={tag.isActive ? "default" : "secondary"}>
                                                    {tag.isActive ? "Active" : "Inactive"}
                                                </Badge>
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex justify-end gap-1">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title="Edit tag"
                                                        onClick={() => openEditDialog(tag)}
                                                    >
                                                        <Pencil className="h-4 w-4" />
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title={tag.isActive ? "Deactivate tag" : "Activate tag"}
                                                        onClick={() => handleToggleStatus(tag)}
                                                    >
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title="Delete tag"
                                                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                        onClick={() => {
                                                            setTagToDelete(tag);
                                                            setDeleteError("");
                                                        }}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing {tags.length ? (pagination.page - 1) * pagination.limit + 1 : 0}
                            {" "}to{" "}
                            {(pagination.page - 1) * pagination.limit + tags.length}
                            {" "}of {pagination.total} tags
                        </p>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={pagination.page <= 1 || loading}
                                onClick={() =>
                                    setPagination((current) => ({
                                        ...current,
                                        page: current.page - 1,
                                    }))
                                }
                            >
                                Previous
                            </Button>

                            <span className="min-w-20 text-center text-sm tabular-nums">
                                Page {pagination.page} of {totalPages}
                            </span>

                            <Button
                                variant="outline"
                                size="sm"
                                disabled={pagination.page >= totalPages || loading}
                                onClick={() =>
                                    setPagination((current) => ({
                                        ...current,
                                        page: current.page + 1,
                                    }))
                                }
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Dialog
                open={formOpen}
                onOpenChange={(open) => {
                    if (!saving) setFormOpen(open);
                }}
            >
                <DialogContent className="sm:max-w-lg">
                    <form onSubmit={handleSubmit}>
                        <DialogHeader>
                            <DialogTitle>
                                {editingTag ? "Edit Tag" : "Create Tag"}
                            </DialogTitle>
                            <DialogDescription>
                                {editingTag
                                    ? "Update the tag details."
                                    : "Create a reusable tag for organizing posts."}
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4 py-5">
                            {formError && (
                                <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                                    {formError}
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="tag-name">Tag Name</Label>
                                <Input
                                    id="tag-name"
                                    value={form.name}
                                    onChange={(event) => handleNameChange(event.target.value)}
                                    placeholder="e.g. Road Construction"
                                    maxLength={40}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tag-slug">Slug</Label>
                                <Input
                                    id="tag-slug"
                                    value={form.slug}
                                    onChange={(event) => {
                                        setSlugManuallyEdited(true);
                                        setForm((current) => ({
                                            ...current,
                                            slug: event.target.value.toLowerCase(),
                                        }));
                                    }}
                                    placeholder="road-construction"
                                />
                                <p className="text-xs text-muted-foreground">
                                    Used for URLs and search-friendly references.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tag-description">Description</Label>
                                <Textarea
                                    id="tag-description"
                                    value={form.description}
                                    onChange={(event) =>
                                        setForm((current) => ({
                                            ...current,
                                            description: event.target.value,
                                        }))
                                    }
                                    placeholder="Brief description of this tag..."
                                    maxLength={200}
                                    rows={3}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Tag Color</Label>
                                <div className="flex flex-wrap gap-2">
                                    {COLORS.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            aria-label={`Select color ${color}`}
                                            aria-pressed={form.color === color}
                                            onClick={() =>
                                                setForm((current) => ({ ...current, color }))
                                            }
                                            className={`h-8 w-8 rounded-full border-2 transition ${form.color === color
                                                ? "scale-110 border-foreground ring-2 ring-ring ring-offset-2"
                                                : "border-transparent"
                                                }`}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between rounded-lg border p-3">
                                <div>
                                    <p className="text-sm font-medium">Active Tag</p>
                                    <p className="text-xs text-muted-foreground">
                                        Inactive tags cannot be selected for new posts.
                                    </p>
                                </div>

                                <Switch
                                    checked={form.isActive}
                                    onCheckedChange={(checked) =>
                                        setForm((current) => ({
                                            ...current,
                                            isActive: checked,
                                        }))
                                    }
                                />
                            </div>
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={saving}
                                onClick={() => setFormOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={saving}>
                                {saving
                                    ? "Saving..."
                                    : editingTag
                                        ? "Save Changes"
                                        : "Create Tag"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <AlertDialog
                open={Boolean(tagToDelete)}
                onOpenChange={(open) => {
                    if (!open && !deleting) {
                        setTagToDelete(null);
                        setDeleteError("");
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this tag?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete{" "}
                            <strong className="text-foreground">
                                {tagToDelete?.name}
                            </strong>
                            ? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    {deleteError && (
                        <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
                            {deleteError}
                        </p>
                    )}

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            disabled={deleting}
                            className="bg-destructive text-white hover:bg-destructive/90"
                            onClick={(event) => {
                                event.preventDefault();
                                handleDelete();
                            }}
                        >
                            {deleting ? "Deleting..." : "Delete Tag"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}