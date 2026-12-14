
import { Link } from "react-router-dom";
import { FiArrowRight, FiUsers } from "react-icons/fi";

const CareersHero = () => {
    return (
        <section className="relative overflow-hidden bg-slate-950 text-white">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 lg:py-32">
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-300">
                        <FiUsers className="text-cyan-400" />
                        Careers at R&C Infra
                    </div>

                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Build Your Career.
                        <span className="block text-cyan-400">
                            Shape the Future.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                        Explore opportunities to contribute to engineering,
                        construction and infrastructure projects while
                        developing your professional skills.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#current-openings"
                            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                        >
                            Explore Opportunities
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

                <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
                    <div className="absolute inset-8 rounded-full border border-cyan-400/20" />
                    <div className="absolute inset-16 rounded-full border border-cyan-400/30" />
                    <div className="absolute inset-24 rounded-full border border-cyan-400/40" />

                    <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-cyan-300/30 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 shadow-2xl shadow-cyan-950">
                        <FiUsers className="text-7xl text-cyan-300" />
                    </div>

                    <div className="absolute left-0 top-1/4 rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl">
                        <p className="text-sm font-semibold">Engineering</p>
                        <p className="mt-1 text-xs text-slate-400">
                            Knowledge & Skills
                        </p>
                    </div>

                    <div className="absolute bottom-10 right-0 rounded-xl border border-white/10 bg-slate-900/90 px-4 py-3 shadow-xl">
                        <p className="text-sm font-semibold">Construction</p>
                        <p className="mt-1 text-xs text-slate-400">
                            Learning & Growth
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareersHero;
