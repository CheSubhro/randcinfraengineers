
import { useCallback, useEffect, useState } from "react";
import {
    MessageSquare,
    Search,
    Eye,
    Trash2,
    Loader2,
    Send,
    RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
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
    getComments,
    getCommentById,
    updateCommentStatus,
    createCommentReply,
    deleteComment,
} from "@/services/commentService";

const LIMIT = 10;

const STATUS_OPTIONS = [
    "pending",
    "approved",
    "rejected",
    "spam",
];

const statusVariant = {
    pending: "secondary",
    approved: "default",
    rejected: "destructive",
    spam: "outline",
};

const getErrorMessage = (error) =>
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again.";

const getCommentData = (response) =>
    response?.data?.data ?? response?.data ?? response;

export default function Comments() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [postId, setPostId] = useState("");

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        page: 1,
        total: 0,
        totalPages: 1,
    });

    const [selectedComment, setSelectedComment] = useState(null);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [replyContent, setReplyContent] = useState("");
    const [replyLoading, setReplyLoading] = useState(false);

    const [pendingAction, setPendingAction] = useState(null);
    const [actionLoading, setActionLoading] = useState(false);

    const fetchComments = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const params = {
                page,
                limit: LIMIT,
                ...(search.trim() && { search: search.trim() }),
                ...(status !== "all" && { status }),
                ...(postId.trim() && { postId: postId.trim() }),
            };

            const response = await getComments(params);
            const result = getCommentData(response);

            const rows = Array.isArray(result?.comments)
                ? result.comments
                : Array.isArray(result)
                    ? result
                    : [];

            setComments(rows);

            setPagination({
                page: result?.pagination?.page || page,
                total: result?.pagination?.total || 0,
                totalPages: result?.pagination?.totalPages || 1,
            });
        } catch (err) {
            setError(getErrorMessage(err));
            setComments([]);
        } finally {
            setLoading(false);
        }
    }, [page, search, status, postId]);

    useEffect(() => {
        fetchComments();
    }, [fetchComments]);

    const handleFilterChange = (setter, value) => {
        setter(value);
        setPage(1);
    };

    const handleViewComment = async (id) => {
        try {
            setDetailsLoading(true);
            setDetailsOpen(true);
            setSelectedComment(null);
            setReplyContent("");

            const response = await getCommentById(id);
            setSelectedComment(getCommentData(response));
        } catch (err) {
            setError(getErrorMessage(err));
            setDetailsOpen(false);
        } finally {
            setDetailsLoading(false);
        }
    };

    const handleConfirmAction = async () => {
        if (!pendingAction) return;

        try {
            setActionLoading(true);
            setError("");
            setSuccess("");

            if (pendingAction.type === "status") {
                await updateCommentStatus(
                    pendingAction.id,
                    pendingAction.status
                );
                setSuccess(
                    `Comment ${pendingAction.status} successfully.`
                );
            }

            if (pendingAction.type === "delete") {
                await deleteComment(pendingAction.id);
                setSuccess("Comment and its replies deleted successfully.");

                if (selectedComment?._id === pendingAction.id) {
                    setDetailsOpen(false);
                    setSelectedComment(null);
                }
            }

            setPendingAction(null);
            await fetchComments();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setActionLoading(false);
        }
    };

    const handleReply = async (event) => {
        event.preventDefault();

        if (!selectedComment?._id || !replyContent.trim()) return;

        try {
            setReplyLoading(true);
            setError("");

            await createCommentReply(
                selectedComment._id,
                replyContent.trim()
            );

            setReplyContent("");
            setSuccess("Admin reply submitted successfully.");

            await handleViewComment(selectedComment._id);
            await fetchComments();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setReplyLoading(false);
        }
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Comments
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Manage, review and moderate post comments.
                    </p>
                </div>

                <Button
                    variant="outline"
                    onClick={fetchComments}
                    disabled={loading}
                >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Refresh
                </Button>
            </div>

            {/* Summary */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STATUS_OPTIONS.map((item) => {
                    const count = comments.filter(
                        (comment) => comment.status === item
                    ).length;

                    return (
                        <Card key={item}>
                            <CardContent className="p-5">
                                <p className="text-sm capitalize text-muted-foreground">
                                    {item} on this page
                                </p>
                                <p className="mt-2 text-2xl font-semibold tabular-nums">
                                    {count}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Filters */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">
                        Filter Comments
                    </CardTitle>
                </CardHeader>

                <CardContent>
                    <div className="grid gap-3 md:grid-cols-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                className="pl-9"
                                placeholder="Search name, email or comment..."
                                value={search}
                                onChange={(e) =>
                                    handleFilterChange(
                                        setSearch,
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <select
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                            value={status}
                            onChange={(e) =>
                                handleFilterChange(
                                    setStatus,
                                    e.target.value
                                )
                            }
                        >
                            <option value="all">All statuses</option>
                            {STATUS_OPTIONS.map((item) => (
                                <option key={item} value={item}>
                                    {item.charAt(0).toUpperCase() + item.slice(1)}
                                </option>
                            ))}
                        </select>

                        <Input
                            placeholder="Filter by Post ID"
                            value={postId}
                            onChange={(e) =>
                                handleFilterChange(
                                    setPostId,
                                    e.target.value
                                )
                            }
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Messages */}
            {error && (
                <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            {/* Comments Table */}
            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="border-b bg-muted/40">
                                <tr className="text-left">
                                    <th className="px-4 py-3 font-medium">Comment</th>
                                    <th className="px-4 py-3 font-medium">Post</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                    <th className="px-4 py-3 font-medium">Date</th>
                                    <th className="px-4 py-3 text-right font-medium">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            <Loader2 className="mx-auto mb-2 h-5 w-5 animate-spin" />
                                            Loading comments...
                                        </td>
                                    </tr>
                                ) : comments.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-4 py-12 text-center text-muted-foreground"
                                        >
                                            <MessageSquare className="mx-auto mb-2 h-8 w-8 opacity-40" />
                                            No comments found.
                                        </td>
                                    </tr>
                                ) : (
                                    comments.map((comment) => (
                                        <tr
                                            key={comment._id || comment.id}
                                            className="border-b last:border-0"
                                        >
                                            <td className="max-w-xs px-4 py-4">
                                                <p className="font-medium">
                                                    {comment.name}
                                                    {comment.isAdminReply && (
                                                        <Badge className="ml-2" variant="outline">
                                                            Admin Reply
                                                        </Badge>
                                                    )}
                                                </p>
                                                <p className="mt-1 truncate text-muted-foreground">
                                                    {comment.content}
                                                </p>
                                            </td>

                                            <td className="max-w-[180px] px-4 py-4">
                                                <p className="truncate">
                                                    {comment.postId?.title || "—"}
                                                </p>
                                            </td>

                                            <td className="px-4 py-4">
                                                <Badge
                                                    variant={statusVariant[comment.status] || "outline"}
                                                    className="capitalize"
                                                >
                                                    {comment.status}
                                                </Badge>
                                            </td>

                                            <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                                                {formatDate(comment.createdAt)}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Button
                                                        size="icon"
                                                        variant="outline"
                                                        title="View comment"
                                                        onClick={() =>
                                                            handleViewComment(comment._id || comment.id)
                                                        }
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Button>

                                                    {!comment.isAdminReply && (
                                                        <>
                                                            <select
                                                                aria-label="Change comment status"
                                                                className="h-9 max-w-28 rounded-md border border-input bg-background px-2 text-xs"
                                                                value={comment.status}
                                                                onChange={(e) =>
                                                                    setPendingAction({
                                                                        type: "status",
                                                                        id: comment._id || comment.id,
                                                                        status: e.target.value,
                                                                    })
                                                                }
                                                            >
                                                                {STATUS_OPTIONS.map((item) => (
                                                                    <option key={item} value={item}>
                                                                        {item}
                                                                    </option>
                                                                ))}
                                                            </select>

                                                            <Button
                                                                size="icon"
                                                                variant="destructive"
                                                                title="Delete comment"
                                                                onClick={() =>
                                                                    setPendingAction({
                                                                        type: "delete",
                                                                        id: comment._id || comment.id,
                                                                    })
                                                                }
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Total: {pagination.total} comments
                        </p>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page <= 1 || loading}
                                onClick={() => setPage((current) => current - 1)}
                            >
                                Previous
                            </Button>

                            <span className="text-sm tabular-nums">
                                Page {pagination.page} of {pagination.totalPages}
                            </span>

                            <Button
                                variant="outline"
                                size="sm"
                                disabled={page >= pagination.totalPages || loading}
                                onClick={() => setPage((current) => current + 1)}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Comment Details and Reply */}
            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
                    <DialogHeader>
                        <DialogTitle>Comment Details</DialogTitle>
                    </DialogHeader>

                    {detailsLoading ? (
                        <div className="py-10 text-center">
                            <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                        </div>
                    ) : selectedComment ? (
                        <div className="space-y-5">
                            <div className="space-y-2">
                                <p className="font-semibold">
                                    {selectedComment.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {selectedComment.email || "Email not available"}
                                </p>
                                <p className="whitespace-pre-wrap rounded-lg bg-muted/40 p-4 text-sm">
                                    {selectedComment.content}
                                </p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge
                                        variant={statusVariant[selectedComment.status] || "outline"}
                                        className="capitalize"
                                    >
                                        {selectedComment.status}
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                        {formatDate(selectedComment.createdAt)}
                                    </span>
                                </div>
                            </div>

                            {selectedComment.parentId && (
                                <div className="rounded-lg border p-3 text-sm">
                                    <p className="mb-1 font-medium">Parent Comment</p>
                                    <p className="text-muted-foreground">
                                        {selectedComment.parentId.content || "Parent comment"}
                                    </p>
                                </div>
                            )}

                            {selectedComment.status === "approved" &&
                                !selectedComment.isAdminReply && (
                                    <form onSubmit={handleReply} className="space-y-3 border-t pt-4">
                                        <label className="text-sm font-medium">
                                            Reply as Admin
                                        </label>

                                        <Textarea
                                            rows={4}
                                            placeholder="Write your reply..."
                                            value={replyContent}
                                            onChange={(e) =>
                                                setReplyContent(e.target.value)
                                            }
                                            maxLength={3000}
                                        />

                                        <Button
                                            type="submit"
                                            disabled={replyLoading || !replyContent.trim()}
                                        >
                                            {replyLoading ? (
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            ) : (
                                                <Send className="mr-2 h-4 w-4" />
                                            )}
                                            Send Reply
                                        </Button>
                                    </form>
                                )}

                            {selectedComment.isAdminReply && (
                                <p className="text-sm text-muted-foreground">
                                    This is an Admin reply.
                                </p>
                            )}
                        </div>
                    ) : (
                        <p className="py-6 text-center text-sm text-muted-foreground">
                            Comment details unavailable.
                        </p>
                    )}
                </DialogContent>
            </Dialog>

            {/* Confirmation */}
            <AlertDialog
                open={Boolean(pendingAction)}
                onOpenChange={(open) => {
                    if (!open && !actionLoading) setPendingAction(null);
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {pendingAction?.type === "delete"
                                ? "Delete this comment?"
                                : "Change comment status?"}
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            {pendingAction?.type === "delete"
                                ? "This will permanently delete the comment and all its replies."
                                : `Are you sure you want to mark this comment as ${pendingAction?.status}?`}
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={actionLoading}>
                            Cancel
                        </AlertDialogCancel>

                        <AlertDialogAction
                            disabled={actionLoading}
                            onClick={(event) => {
                                event.preventDefault();
                                handleConfirmAction();
                            }}
                        >
                            {actionLoading ? "Please wait..." : "Confirm"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
