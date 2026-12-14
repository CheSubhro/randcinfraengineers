
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const TeamCTA = () => {
    return (
        <section className="bg-white px-6 py-20 md:px-10">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-slate-950 px-7 py-14 text-center text-white md:px-16 md:py-20">
                <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
                <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />

                <div className="relative mx-auto max-w-3xl">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
                        Let's Connect
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                        Have a Project That Needs the Right Team?
                    </h2>

                    <p className="mt-5 leading-8 text-slate-300">
                        Get in touch with R&C Infra Engineers to discuss your
                        infrastructure and construction requirements.
                    </p>

                    <Link
                        to="/contact"
                        className="mt-9 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                        Contact Our Team
                        <FiArrowUpRight />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default TeamCTA;
