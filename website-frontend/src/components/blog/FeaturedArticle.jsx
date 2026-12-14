
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiBookOpen, FiClock } from "react-icons/fi";

const FeaturedArticle = () => {
    return (
        <section className="bg-white py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mb-8">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Editor's Pick
                    </span>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                        Featured Article
                    </h2>
                </div>

                <article className="grid overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 md:grid-cols-2">
                    <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 p-10">
                        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-cyan-400/20" />
                        <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full border border-cyan-400/20" />

                        <div className="relative text-center">
                            <FiBookOpen className="mx-auto text-7xl text-cyan-300" />
                            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
                                Infrastructure Insights
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
                        <span className="w-fit rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
                            Construction & Engineering
                        </span>

                        <h3 className="mt-5 text-2xl font-bold leading-snug text-slate-900 md:text-3xl">
                            The Role of Modern Engineering in Building
                            Sustainable Infrastructure
                        </h3>

                        <p className="mt-5 text-sm leading-7 text-slate-600">
                            Discover how thoughtful planning, engineering
                            practices, material selection and construction
                            methods contribute to infrastructure designed
                            for long-term use.
                        </p>

                        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
                            <FiClock />
                            <span>Sample article · 5 min read</span>
                        </div>

                        <Link
                            to="/contact"
                            className="mt-8 inline-flex w-fit items-center gap-2 font-semibold text-cyan-700 transition hover:text-cyan-900"
                        >
                            Discuss This Topic
                            <FiArrowUpRight />
                        </Link>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default FeaturedArticle;
