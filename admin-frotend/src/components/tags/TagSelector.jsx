import { useEffect, useMemo, useState } from "react";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";

import { getTags } from "@/services/tagService";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";

const MAX_TAGS = 10;

export default function TagSelector({
    value = [],
    onChange,
    initialTags = [],
    disabled = false,
}) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [availableTags, setAvailableTags] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const selectedIds = useMemo(
        () => value.map(String),
        [value]
    );

    const allTags = useMemo(() => {
        const map = new Map();

        initialTags.forEach((tag) => {
            if (tag?.id || tag?._id) {
                map.set(String(tag.id || tag._id), tag);
            }
        });

        availableTags.forEach((tag) => {
            map.set(String(tag.id), tag);
        });

        return [...map.values()];
    }, [initialTags, availableTags]);

    const selectedTags = useMemo(
        () =>
            selectedIds
                .map((id) => allTags.find(
                    (tag) => String(tag.id || tag._id) === id
                ))
                .filter(Boolean),
        [selectedIds, allTags]
    );

    useEffect(() => {
        let cancelled = false;

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getTags({
                    page: 1,
                    limit: 100,
                    isActive: true,
                    ...(search.trim() ? { search: search.trim() } : {}),
                });

                if (!cancelled) {
                    setAvailableTags(response.data || []);
                }
            } catch (requestError) {
                if (!cancelled) {
                    setError(
                        requestError?.response?.data?.message ||
                        "Unable to load tags."
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }, 250);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [search]);

    const toggleTag = (tag) => {
        const id = String(tag.id || tag._id);

        if (selectedIds.includes(id)) {
            onChange(selectedIds.filter((item) => item !== id));
            return;
        }

        if (selectedIds.length >= MAX_TAGS) return;

        onChange([...selectedIds, id]);
    };

    const removeTag = (id) => {
        onChange(selectedIds.filter((item) => item !== String(id)));
    };

    return (
        <div className="space-y-3">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        disabled={disabled}
                        className="w-full justify-between font-normal"
                    >
                        <span className="flex items-center gap-2 text-muted-foreground">
                            <Search className="h-4 w-4" />
                            Search and select tags
                        </span>
                        <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent
                    className="w-[--radix-popover-trigger-width] p-0"
                    align="start"
                >
                    <Command shouldFilter={false}>
                        <CommandInput
                            placeholder="Search tags..."
                            value={search}
                            onValueChange={setSearch}
                        />

                        <CommandList>
                            {loading ? (
                                <div className="py-6 text-center text-sm text-muted-foreground">
                                    Loading tags...
                                </div>
                            ) : error ? (
                                <div className="px-3 py-6 text-center text-sm text-destructive">
                                    {error}
                                </div>
                            ) : availableTags.length === 0 ? (
                                <CommandEmpty>No active tags found.</CommandEmpty>
                            ) : (
                                <CommandGroup heading="Available Tags">
                                    {availableTags.map((tag) => {
                                        const id = String(tag.id);
                                        const selected = selectedIds.includes(id);
                                        const limitReached =
                                            selectedIds.length >= MAX_TAGS && !selected;

                                        return (
                                            <CommandItem
                                                key={id}
                                                value={id}
                                                disabled={limitReached}
                                                onSelect={() => toggleTag(tag)}
                                                className="flex items-center justify-between"
                                            >
                                                <span className="flex min-w-0 items-center gap-2">
                                                    <span
                                                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                                                        style={{
                                                            backgroundColor: tag.color || "#64748B",
                                                        }}
                                                    />
                                                    <span className="truncate">{tag.name}</span>
                                                </span>

                                                {selected && (
                                                    <Check className="h-4 w-4 text-primary" />
                                                )}
                                            </CommandItem>
                                        );
                                    })}
                                </CommandGroup>
                            )}
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>

            <div className="flex flex-wrap gap-2">
                {selectedTags.map((tag) => {
                    const id = String(tag.id || tag._id);

                    return (
                        <Badge
                            key={id}
                            variant="secondary"
                            className="gap-1.5 rounded-md px-2.5 py-1"
                            style={{
                                backgroundColor: `${tag.color || "#64748B"}18`,
                                color: tag.color || "#64748B",
                            }}
                        >
                            {tag.name}
                            <button
                                type="button"
                                disabled={disabled}
                                aria-label={`Remove ${tag.name}`}
                                onClick={() => removeTag(id)}
                                className="rounded-full outline-none hover:opacity-70 disabled:pointer-events-none"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </Badge>
                    );
                })}

                {selectedTags.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                        No tags selected yet.
                    </p>
                )}
            </div>

            <p className="text-xs text-muted-foreground">
                {selectedIds.length} of {MAX_TAGS} tags selected.
            </p>
        </div>
    );
}