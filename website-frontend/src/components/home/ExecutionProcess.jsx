import { Link } from "react-router-dom";
import {
    FiMapPin,
    FiPenTool,
    FiHardDrive,
    FiClipboard,
    FiArrowRight,
    FiCheckCircle,
} from "react-icons/fi";

const steps = [
    {
        number: "01",
        title: "Site Survey & Feasibility",
        description:
            "Understanding site conditions, project requirements and feasibility before moving forward.",
        details: [
            "Site Assessment",
            "Requirement Analysis",
            "Feasibility Planning",
        ],
        icon: FiMapPin,
    },
    {
        number: "02",
        title: "Architectural & Structural Design",
        description:
            "Developing thoughtful architectural and structural plans based on project needs and technical requirements.",
        details: [
            "Design Development",
            "Structural Planning",
            "Technical Coordination",
        ],
        icon: FiPenTool,
    },
    {
        number: "03",
        title: "Precision Construction & QA",
        description:
            "Executing construction activities with attention to workmanship, quality checks and site safety.",
        details: [
            "Construction Execution",
            "Quality Assurance",
            "Site Safety",
        ],
        icon: FiHardDrive,
    },
    {
        number: "04",
        title: "Testing & Timely Handover",
        description:
            "Completing applicable inspections, testing and documentation before project handover.",
        details: [
            "Inspection & Testing",
            "Final Documentation",
            "Project Handover",
        ],
        icon: FiClipboard,
    },
];

export default function ExecutionProcess() {
    return (
        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        Our Execution Process
                    </span>

                    <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                        How We
                        <span className="text-blue-800"> Work.</span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
                        A structured approach to engineering and construction,
                        taking every project from initial assessment through
                        design, execution and final handover.
                    </p>
                </div>

                {/* Process Timeline */}
                <div className="relative mt-16">

                    {/* Desktop Connector */}
                    <div className="absolute left-[12.5%] right-[12.5%] top-11 hidden h-px bg-slate-300 lg:block" />

                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <article
                                    key={step.number}
                                    className="group relative"
                                >
                                    {/* Step Icon */}
                                    <div className="relative z-10 flex items-center justify-between lg:justify-center">
                                        <div className="flex h-[88px] w-[88px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-blue-900 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:bg-blue-900 group-hover:text-white group-hover:shadow-lg">
                                            <Icon className="text-3xl" />
                                        </div>

                                        <span className="text-4xl font-bold text-slate-200 lg:hidden">
                                            {step.number}
                                        </span>

                                        <span className="absolute -right-2 -top-2 hidden h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-slate-950 lg:flex">
                                            {step.number}
                                        </span>
                                    </div>

                                    {/* Step Content */}
                                    <div className="mt-7 rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 group-hover:border-blue-200 group-hover:shadow-lg">
                                        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-blue-800">
                                            Step {step.number}
                                        </span>

                                        <h3 className="mt-3 min-h-[56px] text-lg font-bold leading-snug text-slate-950">
                                            {step.title}
                                        </h3>

                                        <p className="mt-3 min-h-[105px] text-sm leading-7 text-slate-600">
                                            {step.description}
                                        </p>

                                        <div className="mt-5 border-t border-slate-100 pt-5">
                                            <ul className="space-y-3">
                                                {step.details.map((detail) => (
                                                    <li
                                                        key={detail}
                                                        className="flex items-center gap-2 text-xs font-medium text-slate-600"
                                                    >
                                                        <FiCheckCircle className="shrink-0 text-blue-700" />
                                                        {detail}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Mobile Connector */}
                                    {index !== steps.length - 1 && (
                                        <div className="absolute -bottom-8 left-11 h-6 w-px bg-slate-300 lg:hidden" />
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Message */}
                <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-100 bg-blue-50 px-7 py-8 sm:flex-row sm:px-10">
                    <div>
                        <h3 className="text-xl font-bold text-slate-950">
                            Every Project Starts with a Plan.
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Let's discuss your requirements and explore
                            the right way forward.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-3 rounded-md bg-blue-900 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-800"
                    >
                        Discuss Your Project
                        <FiArrowRight className="text-lg" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
