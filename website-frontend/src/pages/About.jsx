
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FiArrowRight, FiRefreshCw } from "react-icons/fi";

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    "http://localhost:8000/api";

const PAGE_SLUG = "about-us";

const LEGACY_HEADINGS = [
    "Building Resilient Infrastructure for Tomorrow",
    "Our Engineering & Construction Capabilities",
    "Quality Assurance & Technical Standards",
    "Safety First on Every Site",
    "Sustainable & Responsible Practices",
    "Our Commitment",
];

function getPlainText(node) {
    if (!node) return "";

    if (node.type === "text") {
        return node.text || "";
    }

    return (node.content || [])
        .map(getPlainText)
        .join(" ");
}

function renderLegacyBody(text) {
    const marker = "Key areas of work include:";
    const markerIndex = text.indexOf(marker);

    if (markerIndex === -1) {
        return (
            <p className="text-sm leading-8 text-slate-600 md:text-base">
                {text.trim()}
            </p>
        );
    }

    const introduction = text.slice(0, markerIndex).trim();
    const listContent = text.slice(markerIndex + marker.length).trim();

    const items = listContent
        .split(/(?=\b[1-4]\.\s)/)
        .map((item) => item.trim())
        .filter(Boolean);

    return (
        <div className="space-y-5">
            {introduction && (
                <p className="text-sm leading-8 text-slate-600 md:text-base">
                    {introduction}
                </p>
            )}

            <p className="font-semibold text-slate-800">
                {marker}
            </p>

            <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-blue-700">
                {items.map((item, index) => {
                    const cleanItem = item.replace(/^\d+\.\s*/, "");
                    const separatorIndex = cleanItem.indexOf(":");

                    const title =
                        separatorIndex !== -1
                            ? cleanItem.slice(0, separatorIndex)
                            : "";

                    const description =
                        separatorIndex !== -1
                            ? cleanItem.slice(separatorIndex + 1).trim()
                            : cleanItem;

                    return (
                        <li
                            key={index}
                            className="pl-2 text-sm leading-8 text-slate-600 md:text-base"
                        >
                            {title && (
                                <strong className="text-slate-800">
                                    {title}:{" "}
                                </strong>
                            )}
                            {description}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

function renderLegacyContent(text) {
    const cleanedText = text
        .replace(/^About Us\s*/i, "")
        .replace(/\s+/g, " ")
        .trim();

    const headingPattern = new RegExp(
        `(${LEGACY_HEADINGS.map((heading) =>
            heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        ).join("|")})`,
        "g"
    );

    const parts = cleanedText
        .split(headingPattern)
        .filter(Boolean);

    if (parts.length === 1) {
        return renderLegacyBody(cleanedText);
    }

    const sections = [];
    let currentHeading = null;
    let currentBody = "";

    parts.forEach((part) => {
        if (LEGACY_HEADINGS.includes(part)) {
            if (currentBody.trim()) {
                sections.push({
                    heading: currentHeading,
                    body: currentBody.trim(),
                });
            }

            currentHeading = part;
            currentBody = "";
        } else {
            currentBody += ` ${part}`;
        }
    });

    if (currentBody.trim()) {
        sections.push({
            heading: currentHeading,
            body: currentBody.trim(),
        });
    }

    return (
        <div className="space-y-10">
            {sections.map((section, index) => (
                <section key={index} className="space-y-4">
                    {section.heading && (
                        <h2 className="border-l-4 border-blue-700 pl-4 text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                            {section.heading}
                        </h2>
                    )}

                    {renderLegacyBody(section.body)}
                </section>
            ))}
        </div>
    );
}

function RichTextNode({ node }) {
    if (!node) return null;

    if (node.type === "text") {
        return (node.marks || []).reduce((content, mark, index) => {
            switch (mark.type) {
                case "bold":
                    return <strong key={index}>{content}</strong>;

                case "italic":
                    return <em key={index}>{content}</em>;

                case "underline":
                    return <u key={index}>{content}</u>;

                case "strike":
                    return <s key={index}>{content}</s>;

                case "link":
                    return (
                        <a
                            key={index}
                            href={mark.attrs?.href || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-blue-700 underline underline-offset-4"
                        >
                            {content}
                        </a>
                    );

                default:
                    return content;
            }
        }, node.text || "");
    }

    if (node.type === "hardBreak") {
        return <br />;
    }

    if (
        node.type === "paragraph" &&
        node.content?.length === 1 &&
        node.content[0]?.type === "text"
    ) {
        const text = getPlainText(node);

        const matchingHeadings = LEGACY_HEADINGS.filter((heading) =>
            text.includes(heading)
        );

        if (text.length > 600 && matchingHeadings.length >= 2) {
            return renderLegacyContent(text);
        }
    }

    const children = (node.content || []).map((child, index) => (
        <RichTextNode key={index} node={child} />
    ));

    switch (node.type) {
        case "doc":
            return <div className="space-y-8">{children}</div>;

        case "paragraph":
            return (
                <p className="text-sm leading-8 text-slate-600 md:text-base">
                    {children}
                </p>
            );

        case "heading": {
            const level = Math.min(
                Math.max(node.attrs?.level || 2, 2),
                4
            );

            const HeadingTag = `h${level}`;

            return (
                <HeadingTag className="border-l-4 border-blue-700 pl-4 text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                    {children}
                </HeadingTag>
            );
        }

        case "bulletList":
            return (
                <ul className="list-disc space-y-3 pl-6 text-sm leading-8 text-slate-600 md:text-base">
                    {children}
                </ul>
            );

        case "orderedList":
            return (
                <ol className="list-decimal space-y-3 pl-6 text-sm leading-8 text-slate-600 md:text-base">
                    {children}
                </ol>
            );

        case "listItem":
            return <li className="pl-2">{children}</li>;

        case "blockquote":
            return (
                <blockquote className="border-l-4 border-blue-700 bg-slate-50 px-6 py-4 italic leading-8 text-slate-600">
                    {children}
                </blockquote>
            );

        case "horizontalRule":
            return <hr className="border-slate-200" />;

        case "image":
            return (
                <img
                    src={node.attrs?.src}
                    alt={node.attrs?.alt || ""}
                    className="h-auto w-full rounded-xl object-cover"
                    loading="lazy"
                />
            );

        default:
            return <>{children}</>;
    }
}

function RichTextContent({ content }) {
    if (!content?.content?.length) {
        return null;
    }

    return (
        <div className="space-y-8">
            <RichTextNode node={content} />
        </div>
    );
}

function LoadingState() {
    return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-700" />
                <p className="mt-4 text-sm text-slate-500">
                    Loading About Us...
                </p>
            </div>
        </div>
    );
}

const About = () => {
    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        const fetchPage = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `${API_BASE_URL}/pages/public/${PAGE_SLUG}`,
                    { signal: controller.signal }
                );

                const responseData = response.data;
                let result = responseData?.data ?? responseData;

                if (result?.page) {
                    result = result.page;
                }

                if (Array.isArray(result)) {
                    result =
                        result.find((item) => item.slug === PAGE_SLUG) ||
                        result[0];
                }

                if (!result || result.slug !== PAGE_SLUG) {
                    throw new Error("About Us page was not found.");
                }

                setPage(result);
            } catch (err) {
                if (err.code === "ERR_CANCELED") return;

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load About Us page."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchPage();

        return () => controller.abort();
    }, [retry]);

    if (loading) {
        return <LoadingState />;
    }

    if (error || !page) {
        return (
            <section className="flex min-h-[60vh] items-center justify-center px-4">
                <div className="max-w-md text-center">
                    <h1 className="text-2xl font-bold text-slate-900">
                        Unable to Load About Us
                    </h1>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                        {error || "The requested page is not available."}
                    </p>

                    <button
                        type="button"
                        onClick={() => setRetry((value) => value + 1)}
                        className="mt-6 inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                        <FiRefreshCw />
                        Try Again
                    </button>
                </div>
            </section>
        );
    }

    return (
        <>
            {/* Page Hero */}
            <section className="relative flex min-h-[320px] items-center overflow-hidden bg-slate-950 md:min-h-[430px]">
                {page.featuredImage && (
                    <img
                        src={page.featuredImage}
                        alt={page.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => {
                            event.currentTarget.style.display = "none";
                        }}
                    />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/40" />

                <div className="relative mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
                    <div className="max-w-3xl">
                        <div className="mb-5 flex items-center gap-2 text-sm text-slate-300">
                            <Link to="/" className="hover:text-white">
                                Home
                            </Link>
                            <span>/</span>
                            <span className="text-white">About Us</span>
                        </div>

                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                            Who We Are
                        </span>

                        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-6xl">
                            {page.title}
                        </h1>

                        <div className="mt-6 h-1 w-20 rounded-full bg-blue-500" />
                    </div>
                </div>
            </section>

            {/* About Content */}
            <section className="bg-white py-14 md:py-20">
                <div className="mx-auto max-w-5xl px-5 md:px-8">
                    {page.excerpt && (
                        <div className="mb-12 border-l-4 border-blue-700 bg-slate-50 px-6 py-7 md:px-9">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
                                About R&C Infra Engineers
                            </span>

                            <p className="mt-4 text-base font-medium leading-8 text-slate-800 md:text-lg md:leading-9">
                                {page.excerpt}
                            </p>
                        </div>
                    )}

                    <article className="min-w-0">
                        <RichTextContent content={page.content} />
                    </article>

                    {/* Bottom CTA */}
                    <div className="mt-16 rounded-2xl bg-slate-950 px-6 py-10 text-center md:px-12 md:py-14">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                            Let's Build Together
                        </span>

                        <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold text-white md:text-3xl">
                            Have an Infrastructure Project in Mind?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
                            Get in touch with our team to discuss your
                            engineering and construction requirements.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-7 inline-flex items-center gap-3 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Contact Us
                            <FiArrowRight />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
