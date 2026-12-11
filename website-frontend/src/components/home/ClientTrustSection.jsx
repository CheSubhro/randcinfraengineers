
import { Link } from "react-router-dom";
import {
    FiMessageCircle,
    FiUsers,
    FiFileText,
    FiHandshake,
    FiArrowUpRight,
    FiCheckCircle,
} from "react-icons/fi";

const trustPoints = [
    {
        number: "01",
        icon: FiMessageCircle,
        title: "Clear Communication",
        description:
            "Open communication and regular coordination throughout the project journey.",
    },
    {
        number: "02",
        icon: FiFileText,
        title: "Transparent Coordination",
        description:
            "A structured approach to project planning, updates and important decisions.",
    },
    {
        number: "03",
        icon: FiUsers,
        title: "Client-Focused Approach",
        description:
            "Understanding project requirements and working towards practical solutions.",
    },
    {
        number: "04",
        icon: FiHandshake,
        title: "Long-Term Partnerships",
        description:
            "Building professional relationships through responsibility and collaboration.",
    },
];

export default function ClientTrustSection() {
    return (
        <section className="relative overflow-hidden bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
                            <span className="h-2 w-2 rounded-full bg-amber-500" />
                            Client Trust & Collaboration
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                            Strong Projects Start with
                            <span className="block text-blue-800">
                                Strong Partnerships.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-xl text-sm leading-8 text-slate-600 sm:text-base lg:pb-2">
                        Successful project delivery is built on more than
                        engineering. Clear communication, transparent
                        coordination and a client-focused approach help
                        create a stronger working relationship.
                    </p>
                </div>

                {/* Trust Points */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {trustPoints.map((point) => {
                        const Icon = point.icon;

                        return (
                            <article
                                key={point.number}
                                className="group rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-900 transition-colors group-hover:bg-blue-900 group-hover:text-white">
                                        <Icon className="text-2xl" />
                                    </div>

                                    <span className="text-3xl font-bold text-slate-200">
                                        {point.number}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-lg font-bold text-slate-950">
                                    {point.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {point.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-blue-800">
                                    <FiCheckCircle />
                                    Our Working Approach
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Client Feedback Notice */}
                <div className="mt-12 overflow-hidden rounded-2xl bg-slate-950">
                    <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
                        <div className="flex gap-5">
                            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-amber-400 sm:flex">
                                <FiMessageCircle className="text-3xl" />
                            </div>

                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                                    Client Feedback
                                </span>

                                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                                    Every Partnership Has a Story.
                                </h3>

                                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                                    We value the feedback and experiences of
                                    our project partners. Verified client
                                    testimonials and project stories can be
                                    featured here as they become available.
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-amber-500 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                        >
                            Connect With Us
                            <FiArrowUpRight className="text-lg" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
