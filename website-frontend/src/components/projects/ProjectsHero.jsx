
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const ProjectsHero = () => {
    return (
        <section className="relative isolate overflow-hidden bg-slate-950">
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
                <div className="max-w-3xl">
                    <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
                        <Link to="/" className="transition hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-white">Projects</span>
                    </div>

                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                        Our Portfolio
                    </span>

                    <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                        Projects That Shape{" "}
                        <span className="text-blue-400">Tomorrow.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
                        Explore our showcase of infrastructure and
                        construction project concepts across roads, bridges,
                        buildings and essential public infrastructure.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#project-list"
                            className="inline-flex items-center gap-3 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Explore Projects
                            <FiArrowRight />
                        </a>

                        <Link
                            to="/contact"
                            className="inline-flex items-center rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Discuss Your Project
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsHero;
