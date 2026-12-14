
import { Link } from "react-router-dom";
import { FiBriefcase, FiMapPin, FiArrowUpRight } from "react-icons/fi";

const OPENINGS = [];

const CurrentOpenings = () => {
    return (
        <section
            id="current-openings"
            className="bg-slate-50 py-20 md:py-24"
        >
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mb-10">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Opportunities
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Current Openings
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                        Check this section for available positions and
                        opportunities at R&C Infra Engineers.
                    </p>
                </div>

                {OPENINGS.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2">
                        {OPENINGS.map((job) => (
                            <article
                                key={job.id}
                                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">
                                            {job.title}
                                        </h3>

                                        <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                                            <FiMapPin />
                                            {job.location}
                                        </p>
                                    </div>

                                    <FiBriefcase className="text-2xl text-cyan-700" />
                                </div>

                                <p className="mt-5 text-sm leading-7 text-slate-600">
                                    {job.description}
                                </p>

                                <Link
                                    to="/contact"
                                    className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-700 hover:text-cyan-900"
                                >
                                    Apply / Enquire
                                    <FiArrowUpRight />
                                </Link>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50 text-3xl text-cyan-700">
                            <FiBriefcase />
                        </div>

                        <h3 className="mt-6 text-xl font-bold text-slate-900">
                            No Current Openings
                        </h3>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
                            There are no published job openings at the moment.
                            Please check back later or contact us to make a
                            general career enquiry.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                        >
                            Make a Career Enquiry
                            <FiArrowUpRight />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CurrentOpenings;
