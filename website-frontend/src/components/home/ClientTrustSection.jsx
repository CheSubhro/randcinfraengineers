import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiBriefcase,
    FiHome,
    FiMessageCircle,
    FiMessageSquare,
    FiSettings,
    FiShield,
} from "react-icons/fi";

const partnerCategories = [
    {
        icon: FiHome,
        name: "Government Bodies",
        description: "Public Sector & Municipal Works",
    },
    {
        icon: FiBriefcase,
        name: "Real Estate Developers",
        description: "Commercial & Residential Partners",
    },
    {
        icon: FiSettings,
        name: "Industrial Clients",
        description: "Manufacturing & Plant Facilities",
    },
];

const testimonialSlots = [
    {
        number: "01",
        label: "Client Feedback",
        description:
            "A verified client experience highlighting project coordination, communication and service quality.",
    },
    {
        number: "02",
        label: "Project Experience",
        description:
            "A genuine client review describing their experience working with R&C Infra.",
    },
    {
        number: "03",
        label: "Professional Partnership",
        description:
            "Feedback from a project partner about collaboration and engineering support.",
    },
];

export default function ClientTrustSection() {
    return (
        <div className="bg-white">
            {/* Partner Logos / Collaboration Sectors */}
            <section className="border-y border-slate-200 bg-slate-50/70 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                            Collaboration Network
                        </span>

                        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Building Connections. Creating Value.
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            We build long-term professional relationships across public
                            infrastructure, real estate development, and industrial sectors.
                        </p>
                    </div>

                    {/* Partner Sector Cards */}
                    <div className="mt-10 grid gap-4 sm:grid-cols-3">
                        {partnerCategories.map((partner) => {
                            const Icon = partner.icon;

                            return (
                                <div
                                    key={partner.name}
                                    className="flex min-h-[104px] items-center gap-4 rounded-lg border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-sky-300"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-900">
                                        <Icon className="text-xl" />
                                    </div>

                                    <div className="text-left">
                                        <h3 className="text-sm font-bold text-slate-900">
                                            {partner.name}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-500">
                                            {partner.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <p className="mt-5 text-center text-xs text-slate-400">
                        Client and partner logos will be displayed upon project disclosure
                        approval.
                    </p>
                </div>
            </section>

            {/* Client Testimonials */}
            <section className="py-20 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
                        <div className="max-w-2xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                                Client Testimonials
                            </p>

                            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                                Trust Built Through Partnership
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                                Every successful partnership begins with transparent
                                communication, technical precision, and shared accountability.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                            <FiShield className="text-base text-sky-900" />
                            <span>Verified Client Feedback</span>
                        </div>
                    </div>

                    {/* Testimonial Cards */}
                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {testimonialSlots.map((item) => (
                            <article
                                key={item.number}
                                className="flex min-h-[245px] flex-col rounded-lg border border-slate-200 bg-white p-7 transition-colors duration-150 hover:border-sky-300"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-100 bg-sky-50 text-sky-900">
                                        <FiMessageSquare className="text-lg" />
                                    </div>

                                    <span className="text-xs font-semibold tracking-wider text-slate-400">
                                        {item.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-base font-bold text-slate-900">
                                    {item.label}
                                </h3>

                                <p className="mt-2.5 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>

                                <div className="mt-auto border-t border-slate-100 pt-4">
                                    <p className="text-xs font-semibold text-sky-900">
                                        Awaiting verified client review
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <p className="mt-6 text-center text-xs text-slate-500">
                        Verified client remarks, names, and designations will be published
                        here upon approval.
                    </p>
                </div>
            </section>

            {/* Final CTA Banner */}
            <section className="border-t border-slate-800 bg-slate-950 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                                Start Your Project
                            </p>

                            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                                Planning an Infrastructure or Construction Project?
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                                Share your project requirements with our engineering team to
                                discuss feasibility, timelines, and execution scope.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition-colors duration-150 hover:bg-amber-400"
                            >
                                <span>Get a Free Quote</span>
                                <FiArrowUpRight className="text-base" />
                            </Link>

                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-slate-500 hover:bg-slate-900"
                            >
                                <span>Contact Us</span>
                                <FiMessageCircle className="text-base" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}