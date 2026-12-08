import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Eye,
  FileText,
  ChevronLeft,
  ChevronRight,
  Send,
  RotateCcw,
  Star,
  Image as ImageIcon,
} from "lucide-react";

import {
  getPosts,
  deletePost,
  publishPost,
  unpublishPost,
} from "@/services/postService";

import { getCategories } from "@/services/categoryService";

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

const flattenCategories = (categories, level = 0) => {
  return categories.flatMap((category) => [
    {
      ...category,
      level,
    },
    ...flattenCategories(category.children || [], level + 1),
  ]);
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
};

const getStatusBadge = (status) => {
  const variants = {
    published: "default",
    draft: "secondary",
    scheduled: "outline",
  };

  return (
    <Badge variant={variants[status] || "secondary"} className="capitalize">
      {status}
    </Badge>
  );
};

export default function Posts() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [categoryId, setCategoryId] = useState("all");

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState("");

  const flatCategories = useMemo(
    () => flattenCategories(categories),
    [categories]
  );

  const fetchPosts = async (page = 1) => {
    try {
      setLoading(true);
      setError("");

      const params = {
        page,
        limit: 10,
      };

      if (search.trim()) params.search = search.trim();
      if (status !== "all") params.status = status;
      if (categoryId !== "all") params.categoryId = categoryId;

      const response = await getPosts(params);

      setPosts(response.data || []);
      setPagination(
        response.pagination || {
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 0,
        }
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load posts"
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data || []);
    } catch (err) {
      console.error("Failed to load categories:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      fetchPosts(1);
    }, 350);

    return () => clearTimeout(timeout);
  }, [search, status, categoryId]);

  const handlePageChange = (page) => {
    fetchPosts(page);
  };

  const handleDelete = async (post) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${post.title}"?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(post.id);
      await deletePost(post.id);
      await fetchPosts(pagination.page);
    } catch (err) {
      window.alert(
        err.response?.data?.message || "Failed to delete post"
      );
    } finally {
      setActionLoading(null);
    }
  };

  const handlePublishToggle = async (post) => {
    try {
      setActionLoading(post.id);

      if (post.status === "published") {
        await unpublishPost(post.id);
      } else {
        await publishPost(post.id);
      }

      await fetchPosts(pagination.page);
    } catch (err) {
      window.alert(
        err.response?.data?.message || "Failed to update post status"
      );
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="size-6 text-slate-700" />
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Posts
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage articles, categories and publishing status.
          </p>
        </div>

        <Button
          onClick={() => navigate("/posts/new")}
          className="gap-2"
        >
          <Plus className="size-4" />
          Create Post
        </Button>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="grid gap-3 md:grid-cols-[1fr_180px_220px_auto]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search posts..."
                className="pl-9"
              />
            </div>

            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {flatCategories.map((category) => (
                  <SelectItem
                    key={category.id}
                    value={category.id}
                  >
                    {"— ".repeat(category.level)}
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={() => fetchPosts(1)}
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

      <Card className="overflow-hidden border-slate-200 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Posts
            </h2>
            <p className="text-sm text-slate-500">
              {pagination.total} posts found
            </p>
          </div>
          <Badge variant="outline">
            Page {pagination.page} of {pagination.totalPages || 1}
          </Badge>
        </div>

        {error && (
          <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                <TableHead className="min-w-[280px]">Post</TableHead>
                <TableHead className="min-w-[200px]">Categories</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="min-w-[120px]">Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-slate-500"
                  >
                    Loading posts...
                  </TableCell>
                </TableRow>
              ) : posts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-48">
                    <div className="flex flex-col items-center justify-center gap-2 text-center">
                      <FileText className="size-9 text-slate-300" />
                      <p className="font-medium text-slate-700">
                        No posts found
                      </p>
                      <p className="text-sm text-slate-500">
                        Create a post or change your search filters.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                posts.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                          {post.featuredImage ? (
                            <img
                              src={post.featuredImage}
                              alt={post.title}
                              className="size-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="size-5 text-slate-400" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p className="line-clamp-1 font-semibold text-slate-800">
                            {post.title}
                          </p>
                          <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                            /{post.slug}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex max-w-[240px] flex-wrap gap-1.5">
                        {(post.categories || []).slice(0, 3).map((category) => (
                          <Badge
                            key={category.id || category._id}
                            variant="secondary"
                            className="font-normal"
                          >
                            {category.name}
                          </Badge>
                        ))}
                        {(post.categories || []).length > 3 && (
                          <Badge variant="outline">
                            +{post.categories.length - 3}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>{getStatusBadge(post.status)}</TableCell>

                    <TableCell>
						{post.isFeatured ? (
							<Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
							Featured
							</Badge>
						) : (
							<Badge variant="secondary">
							Non Featured
							</Badge>
						)}
                    </TableCell>

                    <TableCell className="text-sm text-slate-600">
                      {formatDate(post.publishedAt || post.createdAt)}
                    </TableCell>

                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Edit post"
                          onClick={() => navigate(`/posts/${post.id}/edit`)}
                        >
                          <Pencil className="size-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          title={
                            post.status === "published"
                              ? "Unpublish"
                              : "Publish"
                          }
                          disabled={actionLoading === post.id}
                          onClick={() => handlePublishToggle(post)}
                        >
                          {post.status === "published" ? (
                            <RotateCcw className="size-4" />
                          ) : (
                            <Send className="size-4" />
                          )}
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          title="Delete post"
                          disabled={actionLoading === post.id}
                          onClick={() => handleDelete(post)}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
          <p className="text-sm text-slate-500">
            Showing {posts.length} of {pagination.total} posts
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={loading || pagination.page <= 1}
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
                pagination.page >= pagination.totalPages
              }
              onClick={() => handlePageChange(pagination.page + 1)}
            >
              Next
              <ChevronRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}