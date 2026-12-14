
import { Link } from "react-router-dom";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";

const BlogHero = () => {
    return (
        <section className="relative overflow-hidden bg-slate-950 text-white">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 lg:py-32">
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-300">
                        <FiBookOpen className="text-cyan-400" />
                        Insights & Updates
                    </div>

                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Ideas That
                        <span className="block text-cyan-400">
                            Build The Future.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                        Explore perspectives on civil engineering,
                        infrastructure development, construction practices
                        and the ideas shaping tomorrow's built environment.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#latest-articles"
                            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                        >
                            Explore Articles
                            <FiArrowRight />
                        </a>

                        <Link
                            to="/contact"
                            className="rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-md">
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-8 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                                Engineering Insights
                            </span>
                            <FiBookOpen className="text-2xl text-cyan-400" />
                        </div>

                        <div className="mt-12 space-y-4">
                            <div className="h-3 w-2/3 rounded-full bg-cyan-400/70" />
                            <div className="h-3 w-full rounded-full bg-white/15" />
                            <div className="h-3 w-5/6 rounded-full bg-white/15" />
                            <div className="h-3 w-3/4 rounded-full bg-white/15" />
                        </div>

                        <div className="mt-12 grid grid-cols-3 gap-3">
                            {["Design", "Build", "Deliver"].map((item) => (
                                <div
                                    key={item}
                                    className="rounded-xl border border-white/10 bg-white/5 p-3 text-center text-xs font-medium text-slate-300"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="absolute -bottom-5 -right-4 rounded-xl border border-white/10 bg-slate-800 px-5 py-4 shadow-xl">
                        <p className="text-xs text-slate-400">Knowledge</p>
                        <p className="mt-1 font-semibold text-cyan-300">
                            Engineering for Tomorrow
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogHero;
