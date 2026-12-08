
import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Folder,
    FolderTree,
    Plus,
    Search,
    RefreshCw,
    ChevronRight,
    ChevronDown,
    Pencil,
    Trash2,
    Layers3,
    CheckCircle2,
    XCircle,
    Image as ImageIcon,
    LoaderCircle,
    AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import CategoryFormDialog from "@/components/categories/CategoryFormDialog";
import {
    getCategories,
    deleteCategory,
} from "@/services/categoryService";

const getId = (category) => String(category._id || category.id);

const flattenTree = (categories, depth = 0, result = []) => {
    categories.forEach((category) => {
        result.push({ ...category, depth });

        if (category.children?.length) {
            flattenTree(category.children, depth + 1, result);
        }
    });

    return result;
};

const getExpandableIds = (categories, result = []) => {
    categories.forEach((category) => {
        if (category.children?.length) {
            result.push(getId(category));
            getExpandableIds(category.children, result);
        }
    });

    return result;
};

const flattenVisibleTree = (categories, expandedIds, depth = 0, result = []) => {
    categories.forEach((category) => {
        result.push({ ...category, depth });

        if (
            category.children?.length &&
            expandedIds.has(getId(category))
        ) {
            flattenVisibleTree(
                category.children,
                expandedIds,
                depth + 1,
                result
            );
        }
    });

    return result;
};

function StatCard({ title, value, description, icon: Icon }) {
    return (
        <Card className="shadow-none">
            <CardContent className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-muted-foreground">
                        {title}
                    </p>

                    <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
                        {value}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                        {description}
                    </p>
                </div>

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                </div>
            </CardContent>
        </Card>
    );
}

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [expandedIds, setExpandedIds] = useState(new Set());

    const [formOpen, setFormOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const loadCategories = useCallback(async (showRefresh = false) => {
        if (showRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        setError("");

        try {
            const response = await getCategories();
            const items = Array.isArray(response.data) ? response.data : [];

            setCategories(items);
            setExpandedIds(new Set(getExpandableIds(items)));
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load categories. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadCategories();
    }, [loadCategories]);

    const allRows = useMemo(
        () => flattenTree(categories),
        [categories]
    );

    const visibleRows = useMemo(() => {
        const query = search.trim().toLowerCase();

        let rows = query
            ? allRows.filter((category) => {
                return (
                    category.name?.toLowerCase().includes(query) ||
                    category.slug?.toLowerCase().includes(query)
                );
            })
            : flattenVisibleTree(categories, expandedIds);

        if (statusFilter === "active") {
            rows = rows.filter((category) => category.isActive);
        }

        if (statusFilter === "inactive") {
            rows = rows.filter((category) => !category.isActive);
        }

        return rows;
    }, [allRows, categories, expandedIds, search, statusFilter]);

    const stats = useMemo(() => {
        return {
            total: allRows.length,
            active: allRows.filter((item) => item.isActive).length,
            inactive: allRows.filter((item) => !item.isActive).length,
            nested: allRows.filter((item) => item.depth > 0).length,
        };
    }, [allRows]);

    const toggleExpanded = (id) => {
        setExpandedIds((previous) => {
            const next = new Set(previous);

            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }

            return next;
        });
    };

    const openCreateDialog = () => {
        setSelectedCategory(null);
        setFormOpen(true);
    };

    const openEditDialog = (category) => {
        setSelectedCategory(category);
        setFormOpen(true);
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        setDeleting(true);
        setError("");
        setNotice("");

        try {
            await deleteCategory(getId(deleteTarget));

            setDeleteTarget(null);
            setNotice("Category deleted successfully.");

            await loadCategories(true);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete this category."
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="mx-auto w-full max-w-[1600px] space-y-6 pb-10">
            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <FolderTree className="size-4" />
                        <span>Content Management</span>
                        <ChevronRight className="size-3.5" />
                        <span className="text-foreground">Categories</span>
                    </div>

                    <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        Categories
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Organize and manage your content categories and hierarchy.
                    </p>
                </div>

                <Button onClick={openCreateDialog} className="shrink-0">
                    <Plus className="mr-2 size-4" />
                    Add Category
                </Button>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Categories"
                    value={stats.total}
                    description="All categories"
                    icon={FolderTree}
                />

                <StatCard
                    title="Active Categories"
                    value={stats.active}
                    description="Currently active"
                    icon={CheckCircle2}
                />

                <StatCard
                    title="Inactive Categories"
                    value={stats.inactive}
                    description="Currently hidden"
                    icon={XCircle}
                />

                <StatCard
                    title="Nested Categories"
                    value={stats.nested}
                    description="Subcategories at all levels"
                    icon={Layers3}
                />
            </div>

            {/* Main content */}
            <Card className="overflow-hidden shadow-none">
                <div className="flex flex-col gap-4 border-b p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="font-semibold">All Categories</h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            Manage category structure, status and content organization.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">
                        <div className="relative flex-1 sm:w-64">
                            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search categories..."
                                className="pl-9"
                            />
                        </div>

                        <Select
                            value={statusFilter}
                            onValueChange={setStatusFilter}
                        >
                            <SelectTrigger className="w-full sm:w-36">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="active">Active</SelectItem>
                                <SelectItem value="inactive">Inactive</SelectItem>
                            </SelectContent>
                        </Select>

                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => loadCategories(true)}
                            disabled={refreshing}
                            title="Refresh categories"
                        >
                            <RefreshCw
                                className={`size-4 ${refreshing ? "animate-spin" : ""}`}
                            />
                        </Button>
                    </div>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="mx-4 mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 sm:mx-5"
                    >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {notice && (
                    <div
                        role="status"
                        className="mx-4 mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 sm:mx-5"
                    >
                        {notice}
                    </div>
                )}

                <div className="w-full overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/40 hover:bg-muted/40">
                                <TableHead className="min-w-[300px] pl-5">
                                    Category
                                </TableHead>
                                <TableHead className="min-w-[160px]">
                                    Slug
                                </TableHead>
                                <TableHead className="min-w-[100px]">
                                    Posts
                                </TableHead>
                                <TableHead className="min-w-[120px]">
                                    Status
                                </TableHead>
                                <TableHead className="min-w-[110px] text-right pr-5">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-40 text-center">
                                        <LoaderCircle className="mx-auto size-6 animate-spin text-muted-foreground" />
                                        <p className="mt-3 text-sm text-muted-foreground">
                                            Loading categories...
                                        </p>
                                    </TableCell>
                                </TableRow>
                            ) : visibleRows.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-56 text-center">
                                        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-muted">
                                            <Folder className="size-6 text-muted-foreground" />
                                        </div>

                                        <p className="mt-3 font-medium">
                                            {search || statusFilter !== "all"
                                                ? "No matching categories"
                                                : "No categories yet"}
                                        </p>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {search || statusFilter !== "all"
                                                ? "Try changing your search or filter."
                                                : "Create your first category to get started."}
                                        </p>

                                        {!search && statusFilter === "all" && (
                                            <Button
                                                size="sm"
                                                className="mt-4"
                                                onClick={openCreateDialog}
                                            >
                                                <Plus className="mr-2 size-4" />
                                                Create Category
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                visibleRows.map((category) => {
                                    const id = getId(category);
                                    const hasChildren = category.children?.length > 0;
                                    const isExpanded = expandedIds.has(id);

                                    return (
                                        <TableRow key={id} className="group">
                                            <TableCell className="py-3 pl-5">
                                                <div
                                                    className="flex min-w-0 items-center gap-2"
                                                    style={{
                                                        paddingLeft: `${category.depth * 24}px`,
                                                    }}
                                                >
                                                    {hasChildren ? (
                                                        <button
                                                            type="button"
                                                            onClick={() => toggleExpanded(id)}
                                                            className="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-muted hover:text-foreground"
                                                            aria-label={
                                                                isExpanded
                                                                    ? "Collapse category"
                                                                    : "Expand category"
                                                            }
                                                        >
                                                            {isExpanded ? (
                                                                <ChevronDown className="size-4" />
                                                            ) : (
                                                                <ChevronRight className="size-4" />
                                                            )}
                                                        </button>
                                                    ) : (
                                                        <span className="size-6 shrink-0" />
                                                    )}

                                                    <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
                                                        {category.imageUrl ? (
                                                            <img
                                                                src={category.imageUrl}
                                                                alt={category.name}
                                                                className="size-full object-cover"
                                                            />
                                                        ) : (
                                                            <ImageIcon className="size-4 text-muted-foreground" />
                                                        )}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-medium">
                                                            {category.name}
                                                        </p>
                                                        <p className="truncate text-xs text-muted-foreground">
                                                            {category.depth === 0
                                                                ? "Root category"
                                                                : `Level ${category.depth + 1} category`}
                                                        </p>
                                                    </div>

                                                    {hasChildren && (
                                                        <Badge
                                                            variant="secondary"
                                                            className="ml-1 hidden shrink-0 sm:inline-flex"
                                                        >
                                                            {category.children.length}{" "}
                                                            {category.children.length === 1
                                                                ? "child"
                                                                : "children"}
                                                        </Badge>
                                                    )}
                                                </div>
                                            </TableCell>

                                            <TableCell>
                                                <span className="font-mono text-xs text-muted-foreground">
                                                    {category.slug}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                <span className="text-sm tabular-nums">
                                                    {category.postCount ?? 0}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                {category.isActive ? (
                                                    <Badge
                                                        variant="outline"
                                                        className="border-emerald-200 bg-emerald-50 text-emerald-700"
                                                    >
                                                        <span className="mr-1.5 size-1.5 rounded-full bg-emerald-500" />
                                                        Active
                                                    </Badge>
                                                ) : (
                                                    <Badge
                                                        variant="outline"
                                                        className="border-slate-200 bg-slate-100 text-slate-600"
                                                    >
                                                        <span className="mr-1.5 size-1.5 rounded-full bg-slate-400" />
                                                        Inactive
                                                    </Badge>
                                                )}
                                            </TableCell>

                                            <TableCell className="pr-5">
                                                <div className="flex justify-end gap-1">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title="Edit category"
                                                        onClick={() => openEditDialog(category)}
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title={
                                                            hasChildren
                                                                ? "Delete child categories first"
                                                                : "Delete category"
                                                        }
                                                        disabled={hasChildren}
                                                        onClick={() => setDeleteTarget(category)}
                                                        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive disabled:opacity-30"
                                                    >
                                                        <Trash2 className="size-4" />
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

                {!loading && visibleRows.length > 0 && (
                    <div className="flex flex-col gap-2 border-t px-5 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                        <span>
                            Showing {visibleRows.length} of {stats.total} categories
                        </span>

                        <span>
                            Nested hierarchy is displayed using indentation.
                        </span>
                    </div>
                )}
            </Card>

            {/* Create / Edit Dialog */}
            <CategoryFormDialog
                open={formOpen}
                onOpenChange={setFormOpen}
                categories={categories}
                category={selectedCategory}
                onSaved={() => loadCategories(true)}
            />

            {/* Delete Confirmation */}
            <AlertDialog
                open={Boolean(deleteTarget)}
                onOpenChange={(open) => {
                    if (!open && !deleting) setDeleteTarget(null);
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this category?</AlertDialogTitle>

                        <AlertDialogDescription>
                            You are about to delete{" "}
                            <strong className="text-foreground">
                                {deleteTarget?.name}
                            </strong>
                            . This action cannot be undone. Its category image will also be
                            removed from Cloudinary.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>
                            Cancel
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={(event) => {
                                event.preventDefault();
                                handleDelete();
                            }}
                            disabled={deleting}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {deleting && (
                                <LoaderCircle className="mr-2 size-4 animate-spin" />
                            )}
                            Delete Category
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
