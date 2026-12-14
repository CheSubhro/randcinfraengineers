
import {
    FiFileText,
    FiUsers,
    FiMessageSquare,
    FiCheckCircle,
} from "react-icons/fi";

const STEPS = [
    {
        number: "01",
        title: "Application",
        description:
            "Submit your application and relevant professional information through the official contact channel.",
        icon: FiFileText,
    },
    {
        number: "02",
        title: "Application Review",
        description:
            "The application can be reviewed against the requirements of an available position.",
        icon: FiUsers,
    },
    {
        number: "03",
        title: "Discussion",
        description:
            "Shortlisted applicants may be contacted for a discussion or interview.",
        icon: FiMessageSquare,
    },
    {
        number: "04",
        title: "Next Steps",
        description:
            "Suitable applicants are informed about the next steps in the selection process.",
        icon: FiCheckCircle,
    },
];

const RecruitmentProcess = () => {
    return (
        <section className="bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Recruitment Process
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        How the Process Works
                    </h2>

                    <p className="mt-5 leading-8 text-slate-600">
                        A general overview of the application journey. The
                        actual process may vary depending on the position.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map((step) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className="relative rounded-2xl border border-slate-200 p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-700">
                                        <Icon />
                                    </div>

                                    <span className="text-3xl font-bold text-slate-100">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-slate-900">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {step.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default RecruitmentProcess;
