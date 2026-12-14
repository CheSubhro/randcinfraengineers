
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const ProjectsCTA = () => {
    return (
        <section className="bg-white px-5 py-16 md:px-8 md:py-24">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-slate-950 px-6 py-12 md:px-14 md:py-16">
                <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

                <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                            Have a Project?
                        </span>

                        <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                            Let's Build Something That Lasts.
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-slate-300 md:text-base">
                            Have an infrastructure or construction
                            requirement? Connect with our team to discuss
                            your project.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-3 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Contact Our Team
                        <FiArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ProjectsCTA;
