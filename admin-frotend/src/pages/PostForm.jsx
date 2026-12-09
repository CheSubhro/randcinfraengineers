import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    ImagePlus,
    X,
    Save,
    Send,
    CalendarClock,
    Search,
    LoaderCircle,
} from "lucide-react";

import {
    createPost,
    getPostById,
    updatePost,
} from "@/services/postService";

import { getCategories } from "@/services/categoryService";
import PostEditor from "@/components/posts/PostEditor";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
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
import { Separator } from "@/components/ui/separator";
import TagSelector from "@/components/tags/TagSelector";

const EMPTY_CONTENT = {
    type: "doc",
    content: [{ type: "paragraph" }],
};

const flattenCategories = (categories, level = 0) =>
    categories.flatMap((category) => [
        { ...category, level },
        ...flattenCategories(category.children || [], level + 1),
    ]);

const toLocalDateTime = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export default function PostForm() {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [categories, setCategories] = useState([]);
    const [categorySearch, setCategorySearch] = useState("");

    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
    const [excerpt, setExcerpt] = useState("");
    const [content, setContent] = useState(EMPTY_CONTENT);

    const [selectedCategories, setSelectedCategories] = useState([]);

    const [status, setStatus] = useState("draft");
    const [scheduledAt, setScheduledAt] = useState("");
    const [isFeatured, setIsFeatured] = useState(false);

    const [metaTitle, setMetaTitle] = useState("");
    const [metaDescription, setMetaDescription] = useState("");
    const [selectedTagIds, setSelectedTagIds] = useState([]);
    const [initialTags, setInitialTags] = useState([]);

    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [removeImage, setRemoveImage] = useState(false);

    const flatCategories = useMemo(
        () => flattenCategories(categories),
        [categories]
    );

    const filteredCategories = useMemo(() => {
        const search = categorySearch.trim().toLowerCase();

        if (!search) return flatCategories;

        return flatCategories.filter((category) =>
            category.name.toLowerCase().includes(search)
        );
    }, [flatCategories, categorySearch]);

    useEffect(() => {
        let objectUrl;

        if (imageFile) {
            objectUrl = URL.createObjectURL(imageFile);
            setImagePreview(objectUrl);
        }

        return () => {
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [imageFile]);

    useEffect(() => {
        const loadPageData = async () => {
            try {
                setLoading(true);
                setError("");

                const categoryResponse = await getCategories();
                setCategories(categoryResponse.data || []);

                if (isEdit) {
                    const response = await getPostById(id);
                    const post = response.data;

                    setTitle(post.title || "");
                    setSlug(post.slug || "");
                    setSlugManuallyEdited(true);
                    setExcerpt(post.excerpt || "");
                    setContent(post.content || EMPTY_CONTENT);

                    setSelectedCategories(
                        (post.categories || []).map((category) =>
                            String(category.id || category._id)
                        )
                    );

                    const postTags = Array.isArray(post.tags) ? post.tags : [];

                    setInitialTags(postTags);
                    setSelectedTagIds(
                        postTags.map((tag) =>
                            String(typeof tag === "string" ? tag : tag.id || tag._id)
                        )
                    );

                    setStatus(post.status || "draft");
                    setScheduledAt(toLocalDateTime(post.scheduledAt));
                    setIsFeatured(Boolean(post.isFeatured));

                    setMetaTitle(post.metaTitle || "");
                    setMetaDescription(post.metaDescription || "");

                    setImagePreview(post.featuredImage || "");
                }
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load post data"
                );
            } finally {
                setLoading(false);
            }
        };

        loadPageData();
    }, [id, isEdit]);

    const handleTitleChange = (value) => {
        setTitle(value);

        if (!slugManuallyEdited) {
            setSlug(slugify(value));
        }
    };

    const handleSlugChange = (value) => {
        setSlugManuallyEdited(true);
        setSlug(slugify(value));
    };

    const toggleCategory = (categoryId) => {
        setSelectedCategories((current) =>
            current.includes(categoryId)
                ? current.filter((id) => id !== categoryId)
                : [...current, categoryId]
        );
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            setError("Only JPEG, PNG and WebP images are allowed.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size cannot exceed 5MB.");
            event.target.value = "";
            return;
        }

        setError("");
        setImageFile(file);
        setRemoveImage(false);
    };

    const handleRemoveImage = () => {
        setImageFile(null);
        setImagePreview("");
        setRemoveImage(true);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");

            if (!title.trim()) {
                throw new Error("Post title is required.");
            }

            if (!content?.content?.length) {
                throw new Error("Post content is required.");
            }

            if (selectedCategories.length === 0) {
                throw new Error("Select at least one category.");
            }

            if (status === "scheduled" && !scheduledAt) {
                throw new Error("Please select a scheduled date and time.");
            }

            let scheduledDate = null;

            if (status === "scheduled") {
                const date = new Date(scheduledAt);

                if (Number.isNaN(date.getTime()) || date <= new Date()) {
                    throw new Error("Scheduled date must be in the future.");
                }

                scheduledDate = date.toISOString();
            }

            const formData = new FormData();

            formData.append("title", title.trim());
            formData.append("slug", slug.trim());
            formData.append("excerpt", excerpt.trim());
            formData.append("content", JSON.stringify(content));
            formData.append("categories", JSON.stringify(selectedCategories));
            formData.append("status", status);
            formData.append("isFeatured", String(isFeatured));
            formData.append("metaTitle", metaTitle.trim());
            formData.append("metaDescription", metaDescription.trim());
            formData.append("tags", JSON.stringify(selectedTagIds));

            if (status === "scheduled") {
                formData.append("scheduledAt", scheduledDate);
            }

            if (imageFile) {
                formData.append("image", imageFile);
            } else if (isEdit && removeImage) {
                formData.append("removeImage", "true");
            }

            if (isEdit) {
                await updatePost(id, formData);
            } else {
                await createPost(formData);
            }

            navigate("/posts");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Failed to save post"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center gap-2 text-sm text-slate-500">
                <LoaderCircle className="size-5 animate-spin" />
                Loading post...
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => navigate("/posts")}
                    >
                        <ArrowLeft className="size-4" />
                    </Button>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            {isEdit ? "Edit Post" : "Create Post"}
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            {isEdit
                                ? "Update your post details and publishing settings."
                                : "Write, organize and publish a new post."}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate("/posts")}
                        disabled={saving}
                    >
                        Cancel
                    </Button>

                    <Button type="submit" disabled={saving} className="gap-2">
                        {saving ? (
                            <LoaderCircle className="size-4 animate-spin" />
                        ) : (
                            <Save className="size-4" />
                        )}
                        {saving ? "Saving..." : "Save Post"}
                    </Button>
                </div>
            </div>

            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="min-w-0 space-y-6">
                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base">Post Content</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="post-title">Post Title *</Label>
                                <Input
                                    id="post-title"
                                    value={title}
                                    onChange={(event) => handleTitleChange(event.target.value)}
                                    placeholder="Enter post title"
                                    maxLength={180}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="post-slug">Slug</Label>
                                <Input
                                    id="post-slug"
                                    value={slug}
                                    onChange={(event) => handleSlugChange(event.target.value)}
                                    placeholder="post-url-slug"
                                />
                                <p className="text-xs text-slate-500">
                                    URL: /posts/{slug || "your-post-slug"}
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="post-excerpt">Excerpt</Label>
                                <Textarea
                                    id="post-excerpt"
                                    value={excerpt}
                                    onChange={(event) => setExcerpt(event.target.value)}
                                    placeholder="Write a short introduction..."
                                    rows={3}
                                    maxLength={500}
                                />
                                <p className="text-right text-xs text-slate-400">
                                    {excerpt.length}/500
                                </p>
                            </div>

                            <Separator />

                            <div className="space-y-2">
                                <div>
                                    <Label>Post Body *</Label>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Use the toolbar to format your content.
                                    </p>
                                </div>

                                <PostEditor value={content} onChange={setContent} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base">SEO Settings</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="meta-title">Meta Title</Label>
                                <Input
                                    id="meta-title"
                                    value={metaTitle}
                                    onChange={(event) => setMetaTitle(event.target.value)}
                                    placeholder="SEO title"
                                    maxLength={180}
                                />
                                <p className="text-right text-xs text-slate-400">
                                    {metaTitle.length}/180
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="meta-description">Meta Description</Label>
                                <Textarea
                                    id="meta-description"
                                    value={metaDescription}
                                    onChange={(event) =>
                                        setMetaDescription(event.target.value)
                                    }
                                    placeholder="Write a search engine description..."
                                    rows={3}
                                    maxLength={300}
                                />
                                <p className="text-right text-xs text-slate-400">
                                    {metaDescription.length}/300
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label>Post Tags</Label>

                                <TagSelector
                                    value={selectedTagIds}
                                    onChange={setSelectedTagIds}
                                    initialTags={initialTags}
                                    disabled={saving}
                                />

                                <p className="text-xs text-muted-foreground">
                                    Select relevant tags to help organize and discover this post.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base">Publishing</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Post Status</Label>
                                <Select value={status} onValueChange={setStatus}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="draft">Draft</SelectItem>
                                        <SelectItem value="published">Published</SelectItem>
                                        <SelectItem value="scheduled">Scheduled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {status === "scheduled" && (
                                <div className="space-y-2">
                                    <Label htmlFor="scheduled-at">
                                        <span className="flex items-center gap-2">
                                            <CalendarClock className="size-4" />
                                            Schedule Date & Time
                                        </span>
                                    </Label>
                                    <Input
                                        id="scheduled-at"
                                        type="datetime-local"
                                        value={scheduledAt}
                                        onChange={(event) => setScheduledAt(event.target.value)}
                                        min={toLocalDateTime(new Date())}
                                        required
                                    />
                                    <p className="text-xs text-slate-500">
                                        Select a future date and time.
                                    </p>
                                </div>
                            )}

                            <Separator />

                            <label className="flex cursor-pointer items-center justify-between gap-3">
                                <div>
                                    <p className="text-sm font-medium text-slate-800">
                                        Featured Post
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Highlight this post on the website.
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    checked={isFeatured}
                                    onChange={(event) => setIsFeatured(event.target.checked)}
                                    className="size-4 accent-slate-900"
                                />
                            </label>

                            <div className="flex flex-wrap gap-2">
                                <Badge
                                    variant={
                                        status === "published"
                                            ? "default"
                                            : status === "scheduled"
                                                ? "outline"
                                                : "secondary"
                                    }
                                    className="capitalize"
                                >
                                    {status}
                                </Badge>

                                {isFeatured && (
                                    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                                        Featured
                                    </Badge>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base">Categories *</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    value={categorySearch}
                                    onChange={(event) =>
                                        setCategorySearch(event.target.value)
                                    }
                                    placeholder="Search categories..."
                                    className="pl-9"
                                />
                            </div>

                            <div className="max-h-64 space-y-2 overflow-y-auto rounded-lg border border-slate-200 p-3">
                                {filteredCategories.length === 0 ? (
                                    <p className="py-4 text-center text-sm text-slate-500">
                                        No categories found.
                                    </p>
                                ) : (
                                    filteredCategories.map((category) => {
                                        const categoryId = String(
                                            category.id || category._id
                                        );

                                        return (
                                            <label
                                                key={categoryId}
                                                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 hover:bg-slate-50"
                                                style={{
                                                    paddingLeft: `${8 + category.level * 16}px`,
                                                }}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategories.includes(categoryId)}
                                                    onChange={() => toggleCategory(categoryId)}
                                                    className="size-4 accent-slate-900"
                                                />

                                                <span className="text-sm text-slate-700">
                                                    {category.name}
                                                </span>
                                            </label>
                                        );
                                    })
                                )}
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {selectedCategories.map((categoryId) => {
                                    const category = flatCategories.find(
                                        (item) =>
                                            String(item.id || item._id) === categoryId
                                    );

                                    if (!category) return null;

                                    return (
                                        <Badge
                                            key={categoryId}
                                            variant="secondary"
                                            className="gap-1"
                                        >
                                            {category.name}
                                            <button
                                                type="button"
                                                onClick={() => toggleCategory(categoryId)}
                                                className="ml-1 rounded-full hover:text-red-600"
                                                aria-label={`Remove ${category.name}`}
                                            >
                                                <X className="size-3" />
                                            </button>
                                        </Badge>
                                    );
                                })}
                            </div>

                            <p className="text-xs text-slate-500">
                                {selectedCategories.length} categories selected
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-base">Featured Image</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            {imagePreview ? (
                                <div className="relative overflow-hidden rounded-lg border border-slate-200">
                                    <img
                                        src={imagePreview}
                                        alt="Featured preview"
                                        className="aspect-video w-full object-cover"
                                    />

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="destructive"
                                        className="absolute right-2 top-2 size-8"
                                        onClick={handleRemoveImage}
                                        title="Remove image"
                                    >
                                        <X className="size-4" />
                                    </Button>
                                </div>
                            ) : (
                                <label className="flex aspect-video cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 text-center transition hover:border-slate-500 hover:bg-slate-100">
                                    <ImagePlus className="size-8 text-slate-400" />
                                    <span className="text-sm font-medium text-slate-700">
                                        Upload featured image
                                    </span>
                                    <span className="text-xs text-slate-500">
                                        JPEG, PNG or WebP · Max 5MB
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            )}

                            {imagePreview && (
                                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                    <ImagePlus className="size-4" />
                                    Replace image
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="hidden"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            )}

                            <p className="text-xs text-slate-500">
                                The image will be optimized and stored on Cloudinary.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-5">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/posts")}
                    disabled={saving}
                >
                    Cancel
                </Button>

                <Button type="submit" disabled={saving} className="gap-2">
                    {saving ? (
                        <LoaderCircle className="size-4 animate-spin" />
                    ) : status === "published" ? (
                        <Send className="size-4" />
                    ) : (
                        <Save className="size-4" />
                    )}
                    {saving
                        ? "Saving..."
                        : status === "published"
                            ? "Publish Post"
                            : status === "scheduled"
                                ? "Schedule Post"
                                : "Save Draft"}
                </Button>
            </div>
        </form>
    );
}