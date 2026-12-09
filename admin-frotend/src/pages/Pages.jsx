import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Plus,
    Search,
    RefreshCw,
    Pencil,
    Trash2,
    FileText,
    ChevronLeft,
    ChevronRight,
    Send,
    RotateCcw,
    Image as ImageIcon,
} from "lucide-react";

import {
    getPages,
    deletePage,
    publishPage,
    unpublishPage,
} from "@/services/pageservice";

import PageStatusBadge from "@/components/pages/PageStatusBadge";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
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

const PAGE_LIMIT = 10;

const formatDate = (date) => {
    if (!date) return "—";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(date));
};

const getErrorMessage = (error) =>
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again.";

export default function Pages() {
    const navigate = useNavigate();

    const [pages, setPages] = useState([]);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        limit: PAGE_LIMIT,
        totalPages: 0,
        hasNextPage: false,
        hasPrevPage: false,
    });

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [error, setError] = useState("");

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const fetchPages = useCallback(
        async (page = 1) => {
            try {
                setLoading(true);
                setError("");

                const params = {
                    page,
                    limit: PAGE_LIMIT,
                };

                if (search.trim()) {
                    params.search = search.trim();
                }

                if (status !== "all") {
                    params.status = status;
                }

                const response = await getPages(params);

                // Handles both direct JSON payload and Axios-wrapped response.data
                const payload =
                    Array.isArray(response?.data) ? response : response?.data ?? response;

                const pageList = Array.isArray(payload?.data)
                    ? payload.data
                    : Array.isArray(payload?.pages)
                        ? payload.pages
                        : [];

                setPages(pageList);
                setPagination(
                    payload?.pagination || {
                        total: pageList.length,
                        page,
                        limit: PAGE_LIMIT,
                        totalPages: pageList.length ? 1 : 0,
                        hasNextPage: false,
                        hasPrevPage: false,
                    }
                );
            } catch (err) {
                setError(getErrorMessage(err));
                setPages([]);
            } finally {
                setLoading(false);
            }
        },
        [search, status]
    );

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchPages(1);
        }, 350);

        return () => clearTimeout(timeout);
    }, [fetchPages]);

    const handlePageChange = (nextPage) => {
        if (
            nextPage < 1 ||
            (pagination.totalPages && nextPage > pagination.totalPages) ||
            nextPage === pagination.page
        ) {
            return;
        }

        fetchPages(nextPage);
    };

    const handleDelete = (page) => {
        setDeleteTarget(page);
    };

    const confirmDelete = async () => {
        if (!deleteTarget) return;

        const pageId = deleteTarget._id || deleteTarget.id;

        try {
            setIsDeleting(true);
            setError("");

            await deletePage(pageId);

            const nextPage =
                pages.length === 1 && pagination.page > 1
                    ? pagination.page - 1
                    : pagination.page;

            setDeleteTarget(null);
            await fetchPages(nextPage);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsDeleting(false);
        }
    };

    const handlePublishToggle = async (page) => {
        const pageId = page._id || page.id;

        try {
            setActionLoading(pageId);
            setError("");

            if (page.status === "published") {
                await unpublishPage(pageId);
            } else {
                await publishPage(pageId);
            }

            await fetchPages(pagination.page);
        } catch (err) {
            window.alert(getErrorMessage(err));
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <FileText className="size-6 text-slate-700" />
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            Pages
                        </h1>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage your website pages and published content.
                    </p>
                </div>

                <Button
                    type="button"
                    onClick={() => navigate("/pages/new")}
                    className="gap-2"
                >
                    <Plus className="size-4" />
                    Create Page
                </Button>
            </div>

            {/* Filter Card */}
            <Card className="border-slate-200 shadow-sm">
                <CardContent className="p-4">
                    <div className="grid gap-3 md:grid-cols-[1fr_180px_auto]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search pages by title or slug..."
                                className="pl-9"
                            />
                        </div>

                        <Select
                            value={status}
                            onValueChange={(value) => setStatus(value || "all")}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="All statuses" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All statuses</SelectItem>
                                <SelectItem value="published">Published</SelectItem>
                                <SelectItem value="draft">Draft</SelectItem>
                            </SelectContent>
                        </Select>

                        <Button
                            variant="outline"
                            onClick={() => fetchPages(1)}
                            disabled={loading}
                            className="gap-2"
                        >
                            <RefreshCw
                                className={`size-4 ${loading ? "animate-spin" : ""}`}
                            />
                            Refresh
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Pages Table Card */}
            <Card className="overflow-hidden border-slate-200 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <div>
                        <h2 className="font-semibold text-slate-900">
                            All Pages
                        </h2>
                        <p className="text-sm text-slate-500">
                            {pagination.total} pages found
                        </p>
                    </div>
                    <Badge variant="outline">
                        Page {pagination.page} of {pagination.totalPages || 1}
                    </Badge>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="m-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}
                    </div>
                )}

                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-slate-50 hover:bg-slate-50">
                                <TableHead className="min-w-[280px]">Page</TableHead>
                                <TableHead className="min-w-[160px]">Slug</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="min-w-[120px]">Last Updated</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-32 text-center text-slate-500"
                                    >
                                        Loading pages...
                                    </TableCell>
                                </TableRow>
                            ) : pages.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="h-48">
                                        <div className="flex flex-col items-center justify-center gap-2 text-center">
                                            <FileText className="size-9 text-slate-300" />
                                            <p className="font-medium text-slate-700">
                                                No pages found
                                            </p>
                                            <p className="text-sm text-slate-500">
                                                Try changing your search or create a new page.
                                            </p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                pages.map((page) => {
                                    const pageId = page._id || page.id;

                                    return (
                                        <TableRow key={pageId}>
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                                                        {page.featuredImage ? (
                                                            <img
                                                                src={page.featuredImage}
                                                                alt={page.title}
                                                                className="size-full object-cover"
                                                            />
                                                        ) : (
                                                            <ImageIcon className="size-5 text-slate-400" />
                                                        )}
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="line-clamp-1 font-semibold text-slate-800">
                                                            {page.title}
                                                        </p>
                                                        <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                                                            {page.excerpt || "No description"}
                                                        </p>
                                                    </div>
                                                </div>
                                            </TableCell>

                                            <TableCell className="text-sm text-slate-600">
                                                /{page.slug}
                                            </TableCell>

                                            <TableCell>
                                                <PageStatusBadge status={page.status} />
                                            </TableCell>

                                            <TableCell className="text-sm text-slate-600">
                                                {formatDate(page.updatedAt || page.createdAt)}
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex justify-end gap-1">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        title="Edit page"
                                                        onClick={() => navigate(`/pages/${pageId}/edit`)}
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title={
                                                            page.status === "published"
                                                                ? "Unpublish"
                                                                : "Publish"
                                                        }
                                                        disabled={actionLoading === pageId}
                                                        onClick={() => handlePublishToggle(page)}
                                                    >
                                                        {page.status === "published" ? (
                                                            <RotateCcw className="size-4" />
                                                        ) : (
                                                            <Send className="size-4" />
                                                        )}
                                                    </Button>

                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        title="Delete page"
                                                        onClick={() => handleDelete(page)}
                                                        className="text-destructive hover:bg-destructive/10"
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

                {/* Footer Pagination */}
                <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
                    <p className="text-sm text-slate-500">
                        Showing {pages.length} of {pagination.total} pages
                    </p>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={
                                loading ||
                                pagination.page <= 1 ||
                                pagination.hasPrevPage === false
                            }
                            onClick={() => handlePageChange(pagination.page - 1)}
                        >
                            <ChevronLeft className="mr-1 size-4" />
                            Previous
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            disabled={
                                loading ||
                                !pagination.totalPages ||
                                pagination.page >= pagination.totalPages ||
                                pagination.hasNextPage === false
                            }
                            onClick={() => handlePageChange(pagination.page + 1)}
                        >
                            Next
                            <ChevronRight className="ml-1 size-4" />
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Delete Confirmation */}
            <AlertDialog
                open={Boolean(deleteTarget)}
                onOpenChange={(open) => {
                    if (!open && !isDeleting) {
                        setDeleteTarget(null);
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this page?</AlertDialogTitle>

                        <AlertDialogDescription>
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-foreground">
                                "{deleteTarget?.title}"
                            </span>
                            ? This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isDeleting}>
                            Cancel
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={(event) => {
                                event.preventDefault();
                                confirmDelete();
                            }}
                            disabled={isDeleting}
                            className="bg-destructive text-white hover:bg-destructive/90"
                        >
                            {isDeleting ? "Deleting..." : "Delete Page"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}