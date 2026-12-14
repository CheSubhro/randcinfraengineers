
import { Link } from "react-router-dom";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";

const ContactHero = () => {
    return (
        <section className="relative overflow-hidden bg-slate-950 text-white">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 lg:py-32">
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-300">
                        <FiMessageCircle className="text-cyan-400" />
                        Get in Touch
                    </div>

                    <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Let's Start a
                        <span className="block text-cyan-400">
                            Conversation.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                        Have a construction or infrastructure project in mind?
                        Contact R&C Infra Engineers to discuss your requirements
                        and explore how we can work together.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="#contact-form"
                            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                        >
                            Send an Enquiry
                            <FiArrowRight />
                        </a>

                        <Link
                            to="/services"
                            className="rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                        >
                            Explore Services
                        </Link>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-md">
                    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-8 shadow-2xl">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-3xl text-cyan-300">
                            <FiMessageCircle />
                        </div>

                        <h2 className="mt-8 text-2xl font-bold">
                            Tell Us About Your Project
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-slate-300">
                            Share your project requirements, questions or
                            collaboration ideas. We look forward to hearing
                            from you.
                        </p>

                        <div className="mt-8 space-y-3">
                            <div className="h-2 w-full rounded-full bg-white/10" />
                            <div className="h-2 w-4/5 rounded-full bg-white/10" />
                            <div className="h-2 w-3/5 rounded-full bg-cyan-400/40" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactHero;
