
import { useEffect, useMemo, useRef, useState } from "react";
import {
    ImagePlus,
    X,
    Upload,
    LoaderCircle,
    FolderTree,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    createCategory,
    updateCategory,
} from "@/services/categoryService";

import { compressCategoryImage } from "@/utils/compressCategoryImage";

const slugify = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

const flattenCategories = (categories, depth = 0, result = []) => {
    categories.forEach((category) => {
        result.push({ ...category, depth });

        if (category.children?.length) {
            flattenCategories(category.children, depth + 1, result);
        }
    });

    return result;
};

const getDescendantIds = (category) => {
    const ids = new Set();

    const visit = (item) => {
        item.children?.forEach((child) => {
            ids.add(String(child._id || child.id));
            visit(child);
        });
    };

    if (category) visit(category);

    return ids;
};

export default function CategoryFormDialog({
    open,
    onOpenChange,
    categories = [],
    category = null,
    onSaved,
}) {
    const fileInputRef = useRef(null);

    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [slugManual, setSlugManual] = useState(false);
    const [description, setDescription] = useState("");
    const [parentId, setParentId] = useState("");
    const [isActive, setIsActive] = useState(true);

    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [removeExistingImage, setRemoveExistingImage] = useState(false);

    const [isProcessing, setIsProcessing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [error, setError] = useState("");

    const flatCategories = useMemo(
        () => flattenCategories(categories),
        [categories]
    );

    const excludedIds = useMemo(
        () => getDescendantIds(category),
        [category]
    );

    const parentOptions = flatCategories.filter((item) => {
        const itemId = String(item._id || item.id);
        const currentId = String(category?._id || category?.id || "");

        return itemId !== currentId && !excludedIds.has(itemId);
    });

    useEffect(() => {
        if (!open) return;

        setName(category?.name || "");
        setSlug(category?.slug || "");
        setSlugManual(false);
        setDescription(category?.description || "");
        setParentId(
            category?.parentId
                ? String(category.parentId._id || category.parentId)
                : ""
        );
        setIsActive(category?.isActive ?? true);

        setImageFile(null);
        setImagePreview(category?.imageUrl || "");
        setRemoveExistingImage(false);
        setError("");
        setIsProcessing(false);
    }, [open, category]);

    useEffect(() => {
        if (!imageFile) return;

        const previewUrl = URL.createObjectURL(imageFile);
        setImagePreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [imageFile]);

    const handleNameChange = (value) => {
        setName(value);

        if (!slugManual) {
            setSlug(slugify(value));
        }
    };

    const handleImage = async (file) => {
        if (!file) return;

        setError("");
        setIsProcessing(true);

        try {
            const compressedFile = await compressCategoryImage(file);

            setImageFile(compressedFile);
            setRemoveExistingImage(false);
        } catch (err) {
            setError(err.message || "Unable to process image");
        } finally {
            setIsProcessing(false);
        }
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview("");

        if (category?.imageUrl) {
            setRemoveExistingImage(true);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (name.trim().length < 2) {
            setError("Category name must contain at least 2 characters");
            return;
        }

        if (!slugify(slug)) {
            setError("Please enter a valid category slug");
            return;
        }

        const formData = new FormData();

        formData.append("name", name.trim());
        formData.append("slug", slug.trim());
        formData.append("description", description.trim());
        formData.append("parentId", parentId);
        formData.append("isActive", String(isActive));

        if (imageFile) {
            formData.append("image", imageFile);
        } else if (removeExistingImage) {
            formData.append("removeImage", "true");
        }

        setIsSubmitting(true);

        try {
            const categoryId = category?._id || category?.id;

            if (categoryId) {
                await updateCategory(categoryId, formData);
            } else {
                await createCategory(formData);
            }

            onOpenChange(false);
            await onSaved?.();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">
                        {category ? "Edit Category" : "Create New Category"}
                    </DialogTitle>

                    <DialogDescription>
                        {category
                            ? "Update category information and settings."
                            : "Add a new category to organize your content."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 pt-2">
                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="category-name">Category Name *</Label>
                            <Input
                                id="category-name"
                                placeholder="e.g. Technology"
                                value={name}
                                onChange={(e) => handleNameChange(e.target.value)}
                                maxLength={80}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category-slug">Slug *</Label>
                            <Input
                                id="category-slug"
                                placeholder="technology"
                                value={slug}
                                onChange={(e) => {
                                    setSlug(e.target.value);
                                    setSlugManual(true);
                                }}
                                maxLength={100}
                                required
                            />
                            <p className="text-xs text-muted-foreground">
                                {slugManual
                                    ? "Custom slug enabled"
                                    : "Automatically generated from name"}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="category-description">Description</Label>
                        <Textarea
                            id="category-description"
                            placeholder="Write a short category description..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            maxLength={500}
                            rows={3}
                            className="resize-none"
                        />
                        <p className="text-right text-xs text-muted-foreground">
                            {description.length}/500
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label>Parent Category</Label>
                        <Select
                            value={parentId || "root"}
                            onValueChange={(value) =>
                                setParentId(value === "root" ? "" : value)
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select parent category" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="root">
                                    No Parent — Root Category
                                </SelectItem>

                                {parentOptions.map((item) => (
                                    <SelectItem
                                        key={item._id || item.id}
                                        value={String(item._id || item.id)}
                                    >
                                        {"— ".repeat(item.depth)}
                                        {item.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">
                            Leave empty to create a top-level category.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <Label>Category Image</Label>

                        {imagePreview ? (
                            <div className="relative overflow-hidden rounded-xl border bg-muted">
                                <img
                                    src={imagePreview}
                                    alt="Category preview"
                                    className="h-44 w-full object-cover"
                                />

                                <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    className="absolute right-3 top-3"
                                    onClick={removeImage}
                                    disabled={isProcessing}
                                >
                                    <X className="size-4" />
                                </Button>

                                <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-3 py-2 text-xs text-white">
                                    {imageFile
                                        ? `${imageFile.name} · ${(
                                            imageFile.size / 1024
                                        ).toFixed(0)} KB`
                                        : "Current category image"}
                                </div>
                            </div>
                        ) : (
                            <div
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragging(true);
                                }}
                                onDragLeave={() => setDragging(false)}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    setDragging(false);
                                    handleImage(e.dataTransfer.files?.[0]);
                                }}
                                onClick={() => fileInputRef.current?.click()}
                                className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-9 text-center transition ${dragging
                                        ? "border-primary bg-primary/5"
                                        : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
                                    }`}
                            >
                                {isProcessing ? (
                                    <LoaderCircle className="mb-3 size-8 animate-spin text-primary" />
                                ) : (
                                    <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <ImagePlus className="size-6" />
                                    </div>
                                )}

                                <p className="text-sm font-medium">
                                    {isProcessing
                                        ? "Optimizing image..."
                                        : "Drop your image here or browse"}
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    JPEG, PNG or WebP · Maximum 5 MB
                                </p>
                            </div>
                        )}

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(e) => {
                                handleImage(e.target.files?.[0]);
                                e.target.value = "";
                            }}
                        />

                        {!imagePreview && !isProcessing && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload className="mr-2 size-4" />
                                Choose Image
                            </Button>
                        )}
                    </div>

                    <div className="flex items-center justify-between rounded-xl border p-4">
                        <div className="space-y-1">
                            <Label>Category Status</Label>
                            <p className="text-xs text-muted-foreground">
                                Control whether this category is active.
                            </p>
                        </div>

                        <Switch
                            checked={isActive}
                            onCheckedChange={setIsActive}
                        />
                    </div>

                    <div className="flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={isSubmitting || isProcessing}
                        >
                            {isSubmitting && (
                                <LoaderCircle className="mr-2 size-4 animate-spin" />
                            )}
                            {category ? "Save Changes" : "Create Category"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
