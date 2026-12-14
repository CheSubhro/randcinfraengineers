
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

const ServicesHero = () => {
    return (
        <section className="relative isolate overflow-hidden bg-slate-950">
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
                <div>
                    <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
                        <Link to="/" className="transition hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-white">Services</span>
                    </div>

                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                        What We Do
                    </span>

                    <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                        Engineering Solutions for a{" "}
                        <span className="text-blue-400">Stronger Future.</span>
                    </h1>

                    <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 md:text-base">
                        From roads and bridges to complex infrastructure
                        development, we bring engineering knowledge and
                        practical execution together to support lasting
                        infrastructure.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-3 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Discuss Your Project
                            <FiArrowRight />
                        </Link>

                        <a
                            href="#our-services"
                            className="inline-flex items-center rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Explore Services
                        </a>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg">
                    <div className="absolute -inset-4 rounded-3xl border border-blue-400/20" />

                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 p-7 shadow-2xl sm:p-10">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex aspect-square flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-5">
                                <span className="text-3xl font-bold text-blue-400">01</span>
                                <span className="text-sm font-medium text-white">
                                    Plan with Precision
                                </span>
                            </div>

                            <div className="mt-8 flex aspect-square flex-col justify-between rounded-xl border border-white/10 bg-blue-500/10 p-5">
                                <span className="text-3xl font-bold text-cyan-300">02</span>
                                <span className="text-sm font-medium text-white">
                                    Engineer with Care
                                </span>
                            </div>

                            <div className="-mt-8 flex aspect-square flex-col justify-between rounded-xl border border-white/10 bg-blue-500/10 p-5">
                                <span className="text-3xl font-bold text-cyan-300">03</span>
                                <span className="text-sm font-medium text-white">
                                    Execute with Quality
                                </span>
                            </div>

                            <div className="flex aspect-square flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-5">
                                <span className="text-3xl font-bold text-blue-400">04</span>
                                <span className="text-sm font-medium text-white">
                                    Build for Tomorrow
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 rounded-xl border border-blue-400/20 bg-blue-500/10 p-5">
                            <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                                R&C Infra Engineers
                            </p>
                            <p className="mt-2 text-lg font-semibold text-white">
                                Building possibilities through engineering.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesHero;
