
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiClock,
    FiLayers,
    FiMap,
    FiTool,
    FiDroplet,
} from "react-icons/fi";

const BLOG_CATEGORIES = [
    "All Articles",
    "Engineering",
    "Construction",
    "Infrastructure",
    "Technology",
];

const ARTICLES = [
    {
        id: 1,
        category: "Engineering",
        title: "Understanding the Importance of Structural Engineering",
        excerpt:
            "Explore how structural engineering principles contribute to the strength, stability and performance of buildings and infrastructure.",
        readTime: "5 min read",
        icon: FiLayers,
        theme: "from-slate-800 to-blue-950",
    },
    {
        id: 2,
        category: "Construction",
        title: "Key Considerations in Highway Construction",
        excerpt:
            "An overview of planning, site preparation, materials and quality considerations involved in highway construction projects.",
        readTime: "6 min read",
        icon: FiMap,
        theme: "from-slate-800 to-emerald-950",
    },
    {
        id: 3,
        category: "Infrastructure",
        title: "Bridges: Connecting Communities Through Engineering",
        excerpt:
            "Learn about the engineering considerations behind bridge development, from site assessment to construction and maintenance.",
        readTime: "5 min read",
        icon: FiTool,
        theme: "from-slate-800 to-cyan-950",
    },
    {
        id: 4,
        category: "Technology",
        title: "How Technology Is Transforming Construction Projects",
        excerpt:
            "Discover how modern equipment, digital tools and improved project coordination can support construction activities.",
        readTime: "4 min read",
        icon: FiLayers,
        theme: "from-slate-800 to-violet-950",
    },
    {
        id: 5,
        category: "Infrastructure",
        title: "Planning Better Urban Water Supply Systems",
        excerpt:
            "Understand some of the key planning and engineering considerations involved in water supply infrastructure.",
        readTime: "6 min read",
        icon: FiDroplet,
        theme: "from-slate-800 to-sky-950",
    },
    {
        id: 6,
        category: "Construction",
        title: "Why Quality Control Matters on Construction Sites",
        excerpt:
            "A practical overview of inspection, material checks, workmanship and quality monitoring during construction.",
        readTime: "5 min read",
        icon: FiTool,
        theme: "from-slate-800 to-amber-950",
    },
];

const BlogList = () => {
    const [activeCategory, setActiveCategory] = useState("All Articles");

    const filteredArticles = useMemo(() => {
        if (activeCategory === "All Articles") {
            return ARTICLES;
        }

        return ARTICLES.filter(
            (article) => article.category === activeCategory
        );
    }, [activeCategory]);

    return (
        <section
            id="latest-articles"
            className="bg-slate-50 py-20 md:py-24"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                            Knowledge Hub
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Latest Articles
                        </h2>

                        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                            Explore ideas, insights and educational content
                            related to engineering and infrastructure.
                        </p>
                    </div>

                    <span className="text-sm text-slate-500">
                        {filteredArticles.length} articles
                    </span>
                </div>

                <div className="mb-10 flex flex-wrap gap-2">
                    {BLOG_CATEGORIES.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeCategory === category
                                    ? "bg-slate-900 text-white"
                                    : "border border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:text-cyan-700"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredArticles.map((article) => {
                        const Icon = article.icon;

                        return (
                            <article
                                key={article.id}
                                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div
                                    className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${article.theme}`}
                                >
                                    <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
                                    <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-white/10" />

                                    <Icon className="relative text-6xl text-cyan-200 transition duration-300 group-hover:scale-110" />

                                    <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-slate-950/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                                        {article.category}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <FiClock />
                                        <span>{article.readTime}</span>
                                        <span>·</span>
                                        <span>Sample content</span>
                                    </div>

                                    <h3 className="mt-4 text-lg font-bold leading-7 text-slate-900 transition group-hover:text-cyan-700">
                                        {article.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-6 border-t border-slate-100 pt-5">
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 transition hover:text-cyan-900"
                                        >
                                            Discuss This Topic
                                            <FiArrowUpRight />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {filteredArticles.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                        <p className="font-semibold text-slate-700">
                            No articles found in this category.
                        </p>
                        <button
                            type="button"
                            onClick={() => setActiveCategory("All Articles")}
                            className="mt-4 text-sm font-semibold text-cyan-700 hover:text-cyan-900"
                        >
                            View All Articles
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BlogList;
