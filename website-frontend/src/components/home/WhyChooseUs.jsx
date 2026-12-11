
import {
    FiClock,
    FiShield,
    FiAward,
    FiCpu,
    FiArrowUpRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const values = [
    {
        number: "01",
        title: "On-Time Delivery",
        description:
            "Structured planning and strict milestone tracking to support timely project execution.",
        detail: "Timely Project Execution",
        icon: FiClock,
    },
    {
        number: "02",
        title: "Zero-Compromise Safety",
        description:
            "A safety-first approach with site safety protocols and attention to applicable compliance requirements.",
        detail: "Safety & Compliance",
        icon: FiShield,
    },
    {
        number: "03",
        title: "Quality Materials & Testing",
        description:
            "Focus on material quality, appropriate testing standards and skilled engineering supervision.",
        detail: "Quality Commitment & Skilled Team",
        icon: FiAward,
    },
    {
        number: "04",
        title: "Cost-Effective Engineering",
        description:
            "Smart structural planning, modern equipment and technology for practical, client-focused solutions.",
        detail: "Modern Technology & Client Focus",
        icon: FiCpu,
    },
];

export default function WhyChooseUs() {
    return (
        <section className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-700/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                        Why Choose R&C Infra
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Engineering with Purpose.
                        <span className="block text-blue-300">
                            Delivering with Confidence.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                        Our approach brings together quality, safety,
                        engineering expertise and practical project planning
                        to address diverse infrastructure requirements.
                    </p>
                </div>

                {/* Four Column Value Strip */}
                <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.number}
                                className="group relative bg-slate-900/90 p-7 transition-colors duration-300 hover:bg-slate-800 sm:p-8"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold tracking-widest text-amber-400">
                                        {item.number}
                                    </span>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-300 transition-all duration-300 group-hover:border-amber-400/40 group-hover:bg-amber-400 group-hover:text-slate-950">
                                        <Icon className="text-2xl" />
                                    </div>
                                </div>

                                <h3 className="mt-8 text-lg font-bold leading-snug text-white">
                                    {item.title}
                                </h3>

                                <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-400">
                                    {item.description}
                                </p>

                                <div className="mt-6 border-t border-white/10 pt-5">
                                    <span className="text-xs font-semibold leading-5 text-blue-300">
                                        {item.detail}
                                    </span>
                                </div>

                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
                            </article>
                        );
                    })}
                </div>

                {/* Supporting Statement */}
                <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-9 text-center sm:flex-row sm:text-left">
                    <div>
                        <h3 className="text-xl font-bold text-white">
                            Your Vision. Our Engineering Approach.
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Let's explore the right solution for your next project.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-3 rounded-md bg-amber-500 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                    >
                        Work With Us
                        <FiArrowUpRight className="text-lg" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
