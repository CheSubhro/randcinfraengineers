
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

import {
    ArrowLeft,
    Bold,
    Heading2,
    Heading3,
    ImagePlus,
    Italic,
    Link as LinkIcon,
    List,
    ListOrdered,
    Loader2,
    Save,
    Strikethrough,
    Upload,
    X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import api from "@/services/api";

// Store Cloudinary publicId on inline image nodes.
const CustomImage = Image.extend({
    addAttributes() {
        return {
            ...this.parent?.(),
            publicId: {
                default: null,
            },
        };
    },
});

const EMPTY_CONTENT = {
    type: "doc",
    content: [
        {
            type: "paragraph",
            content: [],
        },
    ],
};

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const getResponseData = (response) => {
    const body = response?.data ?? response;
    return body?.data ?? body;
};

export default function PageForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEditMode = Boolean(id);

    const featuredInputRef = useRef(null);
    const inlineInputRef = useRef(null);
    const slugManuallyEdited = useRef(false);

    const [form, setForm] = useState({
        title: "",
        slug: "",
        excerpt: "",
        status: "draft",
        metaTitle: "",
        metaDescription: "",
        featuredImage: "",
        imagePublicId: "",
    });

    const [featuredPreview, setFeaturedPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditMode);
    const [featuredUploading, setFeaturedUploading] = useState(false);
    const [inlineUploading, setInlineUploading] = useState(false);
    const [error, setError] = useState("");

    const editor = useEditor({
        extensions: [
            StarterKit,
            CustomImage.configure({
                inline: false,
                allowBase64: false,
            }),
            Placeholder.configure({
                placeholder: "Start writing your page content...",
            }),
        ],
        content: EMPTY_CONTENT,
        editorProps: {
            attributes: {
                class:
                    "prose prose-slate max-w-none min-h-[350px] px-4 py-3 outline-none focus:outline-none",
            },
        },
    });

    const updateField = (name, value) => {
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Fetch existing page in edit mode.
    useEffect(() => {
        if (!isEditMode || !editor) return;

        let cancelled = false;

        const fetchPage = async () => {
            try {
                setFetching(true);
                setError("");

                const response = await api.get(`/pages/${id}`);
                const page = getResponseData(response);

                if (cancelled) return;

                setForm({
                    title: page.title || "",
                    slug: page.slug || "",
                    excerpt: page.excerpt || "",
                    status: page.status || "draft",
                    metaTitle: page.metaTitle || "",
                    metaDescription: page.metaDescription || "",
                    featuredImage: page.featuredImage || "",
                    imagePublicId: page.imagePublicId || "",
                });

                setFeaturedPreview(page.featuredImage || "");
                slugManuallyEdited.current = true;

                editor.commands.setContent(page.content || EMPTY_CONTENT);
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.message || "Failed to load page."
                    );
                }
            } finally {
                if (!cancelled) {
                    setFetching(false);
                }
            }
        };

        fetchPage();

        return () => {
            cancelled = true;
        };
    }, [id, isEditMode, editor]);

    // Automatically generate slug from title until manually edited.
    const handleTitleChange = (value) => {
        setForm((previous) => ({
            ...previous,
            title: value,
            slug: slugManuallyEdited.current
                ? previous.slug
                : slugify(value),
        }));
    };

    const handleSlugChange = (value) => {
        slugManuallyEdited.current = true;
        updateField("slug", slugify(value));
    };

    // Upload featured image.
    const handleFeaturedImage = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            event.target.value = "";
            return;
        }

        try {
            setFeaturedUploading(true);
            setError("");

            const formData = new FormData();
            formData.append("image", file);

            const response = await api.post(
                "/pages/images/featured",
                formData
            );

            const body = response?.data ?? response;
            const image = body?.data?.image ?? body?.image ?? getResponseData(response);

            const imageUrl = image?.secureUrl || image?.url;

            if (!imageUrl || !image?.publicId) {
                throw new Error("Invalid image upload response.");
            }

            updateField("featuredImage", imageUrl);
            updateField("imagePublicId", image.publicId);
            setFeaturedPreview(imageUrl);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Featured image upload failed."
            );
        } finally {
            setFeaturedUploading(false);
            event.target.value = "";
        }
    };

    // Upload inline image and insert it into Tiptap.
    const handleInlineImage = async (event) => {
        const file = event.target.files?.[0];
        if (!file || !editor) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            event.target.value = "";
            return;
        }

        try {
            setInlineUploading(true);
            setError("");

            const formData = new FormData();
            formData.append("image", file);

            const response = await api.post(
                "/pages/images/inline",
                formData
            );

            const body = response?.data ?? response;
            const image = body?.data?.image ?? body?.image ?? getResponseData(response);

            const imageUrl = image?.secureUrl || image?.url;

            if (!imageUrl || !image?.publicId) {
                throw new Error("Invalid image upload response.");
            }

            editor
                .chain()
                .focus()
                .setImage({
                    src: imageUrl,
                    alt: file.name,
                    publicId: image.publicId,
                })
                .run();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Inline image upload failed."
            );
        } finally {
            setInlineUploading(false);
            event.target.value = "";
        }
    };

    const addLink = () => {
        if (!editor) return;

        const previousUrl = editor.getAttributes("link").href || "";
        const url = window.prompt("Enter URL", previousUrl);

        if (url === null) return;

        if (!url.trim()) {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        editor
            .chain()
            .focus()
            .extendMarkRange("link")
            .setLink({ href: url.trim() })
            .run();
    };

    const handleSubmit = async (event, requestedStatus) => {
        event.preventDefault();

        if (!form.title.trim()) {
            setError("Page title is required.");
            return;
        }

        if (!form.slug.trim()) {
            setError("Page slug is required.");
            return;
        }

        if (!editor) return;

        try {
            setLoading(true);
            setError("");

            const payload = {
                ...form,
                featuredImage: form.featuredImage || null,
                imagePublicId: form.imagePublicId || null,
                status: requestedStatus,
                content: editor.getJSON(),
            };

            if (isEditMode) {
                await api.patch(`/pages/${id}`, payload);
            } else {
                await api.post("/pages", payload);
            }

            navigate("/pages");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save page. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex min-h-[300px] items-center justify-center">
                <Loader2 className="size-7 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6 pb-10">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => navigate("/pages")}
                        aria-label="Back to pages"
                    >
                        <ArrowLeft className="size-4" />
                    </Button>

                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {isEditMode ? "Edit Page" : "Create Page"}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {isEditMode
                                ? "Update your existing page."
                                : "Create a new website page."}
                        </p>
                    </div>
                </div>

                <Button
                    variant="outline"
                    onClick={() => navigate("/pages")}
                >
                    Cancel
                </Button>
            </div>

            {error && (
                <div
                    role="alert"
                    className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                    <p>{error}</p>
                    <button
                        type="button"
                        onClick={() => setError("")}
                        aria-label="Dismiss error"
                    >
                        <X className="size-4" />
                    </button>
                </div>
            )}

            <form
                onSubmit={(event) => handleSubmit(event, form.status)}
                className="grid gap-6 lg:grid-cols-[1fr_300px]"
            >
                {/* Main Content */}
                <div className="space-y-6">
                    <Card>
                        <CardContent className="space-y-5 pt-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">Page Title *</Label>
                                <Input
                                    id="title"
                                    value={form.title}
                                    onChange={(event) =>
                                        handleTitleChange(event.target.value)
                                    }
                                    placeholder="Enter page title"
                                    maxLength={150}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug *</Label>
                                <div className="flex items-center rounded-md border bg-muted/30 px-3">
                                    <span className="shrink-0 text-sm text-muted-foreground">
                                        /
                                    </span>
                                    <input
                                        id="slug"
                                        value={form.slug}
                                        onChange={(event) =>
                                            handleSlugChange(event.target.value)
                                        }
                                        placeholder="page-slug"
                                        className="h-10 w-full bg-transparent px-2 text-sm outline-none"
                                        maxLength={180}
                                        required
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    URL-friendly name. You can edit it manually.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="excerpt">Excerpt</Label>
                                <Textarea
                                    id="excerpt"
                                    value={form.excerpt}
                                    onChange={(event) =>
                                        updateField("excerpt", event.target.value)
                                    }
                                    placeholder="Write a short page description..."
                                    maxLength={300}
                                    rows={3}
                                />
                                <p className="text-right text-xs text-muted-foreground">
                                    {form.excerpt.length}/300
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Rich Text Editor */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Page Content</CardTitle>
                        </CardHeader>

                        <CardContent>
                            <div className="overflow-hidden rounded-lg border">
                                <div className="flex flex-wrap items-center gap-1 border-b bg-muted/30 p-2">
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor?.chain().focus().toggleBold().run()
                                        }
                                        disabled={!editor}
                                        title="Bold"
                                    >
                                        <Bold className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor?.chain().focus().toggleItalic().run()
                                        }
                                        disabled={!editor}
                                        title="Italic"
                                    >
                                        <Italic className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor?.chain().focus().toggleStrike().run()
                                        }
                                        disabled={!editor}
                                        title="Strikethrough"
                                    >
                                        <Strikethrough className="size-4" />
                                    </Button>

                                    <div className="mx-1 h-6 w-px bg-border" />

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor
                                                ?.chain()
                                                .focus()
                                                .toggleHeading({ level: 2 })
                                                .run()
                                        }
                                        disabled={!editor}
                                        title="Heading 2"
                                    >
                                        <Heading2 className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor
                                                ?.chain()
                                                .focus()
                                                .toggleHeading({ level: 3 })
                                                .run()
                                        }
                                        disabled={!editor}
                                        title="Heading 3"
                                    >
                                        <Heading3 className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor?.chain().focus().toggleBulletList().run()
                                        }
                                        disabled={!editor}
                                        title="Bullet List"
                                    >
                                        <List className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={() =>
                                            editor?.chain().focus().toggleOrderedList().run()
                                        }
                                        disabled={!editor}
                                        title="Numbered List"
                                    >
                                        <ListOrdered className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="ghost"
                                        onClick={addLink}
                                        disabled={!editor}
                                        title="Insert Link"
                                    >
                                        <LinkIcon className="size-4" />
                                    </Button>

                                    <div className="mx-1 h-6 w-px bg-border" />

                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => inlineInputRef.current?.click()}
                                        disabled={inlineUploading || !editor}
                                    >
                                        {inlineUploading ? (
                                            <Loader2 className="mr-2 size-4 animate-spin" />
                                        ) : (
                                            <ImagePlus className="mr-2 size-4" />
                                        )}
                                        Image
                                    </Button>

                                    <input
                                        ref={inlineInputRef}
                                        type="file"
                                        accept="image/jpg,image/jpeg,image/png,image/webp"
                                        className="hidden"
                                        onChange={handleInlineImage}
                                    />
                                </div>

                                <EditorContent editor={editor} />
                            </div>

                            <p className="mt-2 text-xs text-muted-foreground">
                                Use the toolbar to format text, add links, lists and images.
                            </p>
                        </CardContent>
                    </Card>

                    {/* SEO */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Search Engine Optimization
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-5">
                            <div className="space-y-2">
                                <Label htmlFor="metaTitle">Meta Title</Label>
                                <Input
                                    id="metaTitle"
                                    value={form.metaTitle}
                                    onChange={(event) =>
                                        updateField("metaTitle", event.target.value)
                                    }
                                    placeholder="SEO title"
                                    maxLength={60}
                                />
                                <p className="text-right text-xs text-muted-foreground">
                                    {form.metaTitle.length}/60
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="metaDescription">
                                    Meta Description
                                </Label>
                                <Textarea
                                    id="metaDescription"
                                    value={form.metaDescription}
                                    onChange={(event) =>
                                        updateField("metaDescription", event.target.value)
                                    }
                                    placeholder="Short description for search engines"
                                    maxLength={160}
                                    rows={3}
                                />
                                <p className="text-right text-xs text-muted-foreground">
                                    {form.metaDescription.length}/160
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Publish</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="status">Page Status</Label>
                                <select
                                    id="status"
                                    value={form.status}
                                    onChange={(event) =>
                                        updateField("status", event.target.value)
                                    }
                                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>

                            <Button
                                type="submit"
                                className="w-full gap-2"
                                disabled={loading || featuredUploading || inlineUploading}
                            >
                                {loading ? (
                                    <Loader2 className="size-4 animate-spin" />
                                ) : (
                                    <Save className="size-4" />
                                )}
                                {loading
                                    ? "Saving..."
                                    : form.status === "published"
                                        ? "Publish Page"
                                        : "Save Draft"}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full"
                                disabled={loading || featuredUploading || inlineUploading}
                                onClick={(event) => handleSubmit(event, "draft")}
                            >
                                Save as Draft
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Featured Image */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Featured Image
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-3">
                            {featuredPreview ? (
                                <div className="group relative overflow-hidden rounded-lg border">
                                    <img
                                        src={featuredPreview}
                                        alt="Featured"
                                        className="aspect-video w-full object-cover"
                                    />
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        size="icon"
                                        className="absolute right-2 top-2"
                                        onClick={() => {
                                            setFeaturedPreview("");
                                            updateField("featuredImage", "");
                                            updateField("imagePublicId", "");
                                            if (featuredInputRef.current) {
                                                featuredInputRef.current.value = "";
                                            }
                                        }}
                                        aria-label="Remove featured image"
                                    >
                                        <X className="size-4" />
                                    </Button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => featuredInputRef.current?.click()}
                                    disabled={featuredUploading}
                                    className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed bg-muted/20 text-muted-foreground transition hover:border-primary hover:text-primary"
                                >
                                    {featuredUploading ? (
                                        <Loader2 className="size-7 animate-spin" />
                                    ) : (
                                        <Upload className="size-7" />
                                    )}
                                    <span className="text-sm font-medium">
                                        {featuredUploading
                                            ? "Uploading..."
                                            : "Upload Featured Image"}
                                    </span>
                                    <span className="text-xs">
                                        JPEG, PNG or WebP
                                    </span>
                                </button>
                            )}

                            <input
                                ref={featuredInputRef}
                                type="file"
                                accept="image/jpg,image/jpeg,image/png,image/webp"
                                className="hidden"
                                onChange={handleFeaturedImage}
                            />

                            {featuredPreview && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => featuredInputRef.current?.click()}
                                    disabled={featuredUploading}
                                >
                                    Replace Image
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </form>
        </div>
    );
}
