
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiTarget,
    FiEye,
    FiShield,
    FiTool,
    FiUsers,
    FiCheck,
} from "react-icons/fi";

const strengths = [
    {
        icon: FiTool,
        title: "Modern Machinery & Technology",
        description: "Technology-driven approaches for engineering and construction work.",
    },
    {
        icon: FiShield,
        title: "Safety-First Execution",
        description: "A strong focus on safety, planning and responsible execution.",
    },
    {
        icon: FiUsers,
        title: "Structural Engineering Expertise",
        description: "Engineering knowledge for diverse project requirements.",
    },
    {
        icon: FiCheck,
        title: "Quality-Focused Delivery",
        description: "Attention to quality at every stage of project execution.",
    },
];

export default function AboutSnapshot() {
    const [imageLoaded, setImageLoaded] = useState(true);

    return (
        <section className="overflow-hidden bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <div className="mb-12 max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
                        About Our Company
                    </span>

                    <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                        Engineering Solutions.
                        <span className="block text-blue-800">
                            Building Stronger Futures.
                        </span>
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                        Discover R&C Infra Engineers and our approach to
                        engineering, construction and infrastructure solutions.
                    </p>
                </div>

                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* Left: Team Image */}
                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-blue-100 blur-2xl" />

                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 shadow-xl sm:aspect-[5/4]">
                            {imageLoaded ? (
                                <img
                                    src="/images/about-engineering-team.webp"
                                    alt="R&C Infra Engineers site and engineering team"
                                    className="h-full w-full object-cover"
                                    onError={() => setImageLoaded(false)}
                                />
                            ) : (
                                <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-800 p-8 text-center text-white">
                                    <FiTool className="mb-5 text-6xl text-amber-400" />
                                    <p className="text-xl font-bold">
                                        R&C Infra Engineers
                                    </p>
                                    <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
                                        Engineering, Construction &
                                        Infrastructure Solutions
                                    </p>
                                    <span className="mt-8 rounded-full border border-white/20 px-4 py-2 text-xs text-slate-300">
                                        Team Photo Placeholder
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Image Overlay Label */}
                        <div className="absolute -bottom-5 right-4 rounded-xl bg-blue-900 px-6 py-4 text-white shadow-xl sm:-right-5 sm:px-8">
                            <p className="text-sm font-bold">
                                R&C Infra Engineers
                            </p>
                            <p className="mt-1 text-xs text-blue-200">
                                Engineering & Infrastructure
                            </p>
                        </div>

                        <div className="absolute -left-3 top-8 hidden h-20 w-2 rounded-full bg-amber-400 sm:block" />
                    </div>

                    {/* Right: Company Overview */}
                    <div className="pt-4 lg:pt-0">
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-900">
                            Who We Are
                        </span>

                        <h3 className="mt-5 text-2xl font-bold leading-snug text-slate-950 sm:text-3xl">
                            A Commitment to Quality,
                            <span className="text-blue-800">
                                {" "}Safety & Excellence.
                            </span>
                        </h3>

                        <p className="mt-5 text-sm leading-8 text-slate-600">
                            R&C Infra Engineers aims to deliver integrated
                            solutions across engineering, construction and
                            infrastructure. Our approach focuses on thoughtful
                            planning, technical expertise, responsible execution
                            and a commitment to quality.
                        </p>

                        {/* Mission & Vision */}
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-900">
                                    <FiTarget className="text-xl" />
                                </div>

                                <h4 className="mt-4 text-base font-bold text-slate-900">
                                    Our Mission
                                </h4>

                                <p className="mt-2 text-xs leading-6 text-slate-600">
                                    To provide reliable engineering and
                                    infrastructure solutions with a focus
                                    on quality, safety and client needs.
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                                    <FiEye className="text-xl" />
                                </div>

                                <h4 className="mt-4 text-base font-bold text-slate-900">
                                    Our Vision
                                </h4>

                                <p className="mt-2 text-xs leading-6 text-slate-600">
                                    To contribute to a stronger future through
                                    responsible engineering and sustainable
                                    infrastructure development.
                                </p>
                            </div>
                        </div>

                        {/* Core Strengths */}
                        <div className="mt-9">
                            <h4 className="text-base font-bold text-slate-950">
                                Our Core Strengths
                            </h4>

                            <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                                {strengths.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div key={item.title} className="flex gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                                                <Icon className="text-lg" />
                                            </div>

                                            <div>
                                                <h5 className="text-sm font-semibold text-slate-900">
                                                    {item.title}
                                                </h5>
                                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Quality & Certification */}
                        <div className="mt-8 flex gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                                <FiShield className="text-2xl" />
                            </div>

                            <div>
                                <h4 className="text-sm font-bold text-slate-900">
                                    Quality & Compliance
                                </h4>
                                <p className="mt-1 text-xs leading-6 text-slate-600">
                                    Committed to quality-focused processes,
                                    safety practices and applicable industry
                                    standards. Verified certification details
                                    can be displayed here.
                                </p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-9">
                            <Link
                                to="/about"
                                className="inline-flex items-center gap-3 rounded-md bg-blue-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-800"
                            >
                                More About Us
                                <FiArrowUpRight className="text-lg" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
