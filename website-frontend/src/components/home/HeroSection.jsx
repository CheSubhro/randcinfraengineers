import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiCheck,
    FiLayers,
    FiTool,
    FiCompass,
} from "react-icons/fi";

const expertise = [
    "Engineering Solutions",
    "Construction & Infrastructure",
    "Project Planning & Execution",
];

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-slate-50">
            <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">

                {/* Left Content */}
                <div className="relative z-10">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-900">
                        <span className="h-2 w-2 rounded-full bg-blue-700" />
                        R&C Infra Engineers
                    </div>

                    <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                        Building
                        <span className="text-blue-800"> Possibilities.</span>
                        <br />
                        Engineering
                        <span className="block font-love text-5xl font-normal text-amber-600 sm:text-6xl lg:text-7xl">
                            The Future.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
                        From engineering and construction to infrastructure
                        development and project execution, we bring diverse
                        solutions together to help turn ideas into reality.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link
                            to="/services"
                            className="inline-flex items-center justify-center gap-3 rounded-md bg-blue-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            Explore Our Services
                            <FiArrowUpRight className="text-lg" />
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center gap-3 rounded-md border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-800 transition hover:border-blue-800 hover:text-blue-800"
                        >
                            Contact Us
                            <FiArrowUpRight className="text-lg" />
                        </Link>
                    </div>

                    <div className="mt-10 grid gap-3 sm:grid-cols-2">
                        {expertise.map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-2 text-xs font-medium text-slate-600"
                            >
                                <FiCheck className="shrink-0 text-blue-700" />
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Visual */}
                <div className="relative mx-auto w-full max-w-xl">
                    <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-amber-200/60 blur-3xl" />
                    <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-blue-300/50 blur-3xl" />

                    <div className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 shadow-2xl sm:p-9">
                        {/* Decorative Grid */}
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage:
                                    "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
                                backgroundSize: "35px 35px",
                            }}
                        />

                        <div className="relative">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                                    Our Expertise
                                </span>
                                <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] text-slate-300">
                                    R&C INFRA
                                </span>
                            </div>

                            {/* Main Illustration */}
                            <div className="relative my-10 flex aspect-square max-h-[310px] items-center justify-center">
                                <div className="absolute h-[90%] w-[90%] rounded-full border border-blue-400/20" />
                                <div className="absolute h-[70%] w-[70%] rounded-full border border-blue-400/30" />
                                <div className="absolute h-[48%] w-[48%] rounded-full border border-amber-400/40" />

                                <div className="relative flex h-40 w-40 flex-col items-center justify-center rounded-2xl border border-white/20 bg-blue-900 shadow-2xl sm:h-48 sm:w-48">
                                    <FiLayers className="mb-3 text-4xl text-amber-300 sm:text-5xl" />
                                    <span className="text-2xl font-bold tracking-tight text-white">
                                        R&C
                                    </span>
                                    <span className="mt-1 text-[9px] uppercase tracking-[0.25em] text-blue-200">
                                        Engineers
                                    </span>
                                </div>

                                <div className="absolute left-0 top-10 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-slate-800 text-amber-300 shadow-lg">
                                    <FiTool className="text-2xl" />
                                </div>

                                <div className="absolute bottom-8 right-0 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-slate-800 text-blue-300 shadow-lg">
                                    <FiCompass className="text-2xl" />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
                                <div>
                                    <p className="text-xs font-semibold text-white">
                                        Engineering
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-400">
                                        Smart solutions
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-white">
                                        Construction
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-400">
                                        Quality execution
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-white">
                                        Infrastructure
                                    </p>
                                    <p className="mt-1 text-[10px] text-slate-400">
                                        Built for tomorrow
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -bottom-5 -left-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xl sm:-left-8">
                        <p className="text-xs font-semibold text-slate-900">
                            One Team. Diverse Solutions.
                        </p>
                        <p className="mt-1 text-[10px] text-slate-500">
                            Turning ideas into possibilities.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}