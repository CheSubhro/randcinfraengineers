
import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";

import {
    Bold,
    Italic,
    Strikethrough,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    Quote,
    Undo2,
    Redo2,
    Link as LinkIcon,
    Unlink,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const ToolbarButton = ({ active, onClick, children, label }) => (
    <Button
        type="button"
        size="icon"
        variant={active ? "secondary" : "ghost"}
        className="size-8"
        title={label}
        onClick={onClick}
    >
        {children}
    </Button>
);

export default function PostEditor({ value, onChange }) {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Link.configure({
                openOnClick: false,
                autolink: true,
                HTMLAttributes: {
                    class: "text-blue-600 underline underline-offset-2",
                    rel: "noopener noreferrer",
                    target: "_blank",
                },
            }),
            Placeholder.configure({
                placeholder: "Start writing your post...",
            }),
        ],
        content: value || {
            type: "doc",
            content: [{ type: "paragraph" }],
        },
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
            onChange(editor.getJSON());
        },
        editorProps: {
            attributes: {
                class:
                    "prose prose-slate max-w-none min-h-[350px] px-5 py-4 text-sm focus:outline-none",
            },
        },
    });

    useEffect(() => {
        if (!editor || !value) return;

        if (JSON.stringify(editor.getJSON()) !== JSON.stringify(value)) {
            editor.commands.setContent(value);
        }
    }, [editor, value]);

    const addLink = () => {
        if (!editor) return;

        const previousUrl = editor.getAttributes("link").href || "";
        const url = window.prompt("Enter URL", previousUrl);

        if (url === null) return;

        if (!url.trim()) {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        let normalizedUrl = url.trim();

        if (!/^https?:\/\//i.test(normalizedUrl)) {
            normalizedUrl = `https://${normalizedUrl}`;
        }

        try {
            const parsedUrl = new URL(normalizedUrl);

            if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                throw new Error("Invalid URL");
            }

            editor
                .chain()
                .focus()
                .extendMarkRange("link")
                .setLink({ href: parsedUrl.toString() })
                .run();
        } catch {
            window.alert("Please enter a valid URL.");
        }
    };

    if (!editor) {
        return (
            <div className="flex min-h-[400px] items-center justify-center text-sm text-slate-500">
                Loading editor...
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 p-2">
                <ToolbarButton
                    label="Bold"
                    active={editor.isActive("bold")}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    <Bold className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Italic"
                    active={editor.isActive("italic")}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    <Italic className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Strikethrough"
                    active={editor.isActive("strike")}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                    <Strikethrough className="size-4" />
                </ToolbarButton>

                <Separator orientation="vertical" className="mx-1 h-6" />

                <ToolbarButton
                    label="Heading 2"
                    active={editor.isActive("heading", { level: 2 })}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 2 }).run()
                    }
                >
                    <Heading2 className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Heading 3"
                    active={editor.isActive("heading", { level: 3 })}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 3 }).run()
                    }
                >
                    <Heading3 className="size-4" />
                </ToolbarButton>

                <Separator orientation="vertical" className="mx-1 h-6" />

                <ToolbarButton
                    label="Bullet list"
                    active={editor.isActive("bulletList")}
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                >
                    <List className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Numbered list"
                    active={editor.isActive("orderedList")}
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                >
                    <ListOrdered className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Blockquote"
                    active={editor.isActive("blockquote")}
                    onClick={() => editor.chain().focus().toggleBlockquote().run()}
                >
                    <Quote className="size-4" />
                </ToolbarButton>

                <Separator orientation="vertical" className="mx-1 h-6" />

                <ToolbarButton label="Add link" onClick={addLink}>
                    <LinkIcon className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Remove link"
                    onClick={() => editor.chain().focus().unsetLink().run()}
                >
                    <Unlink className="size-4" />
                </ToolbarButton>

                <div className="flex-1" />

                <ToolbarButton
                    label="Undo"
                    onClick={() => editor.chain().focus().undo().run()}
                >
                    <Undo2 className="size-4" />
                </ToolbarButton>

                <ToolbarButton
                    label="Redo"
                    onClick={() => editor.chain().focus().redo().run()}
                >
                    <Redo2 className="size-4" />
                </ToolbarButton>
            </div>

            <EditorContent editor={editor} />
        </div>
    );
}
