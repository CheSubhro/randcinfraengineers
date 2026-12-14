
import { FiShield, FiUsers, FiTarget } from "react-icons/fi";

const VALUES = [
    {
        title: "Collaboration",
        description:
            "Coordination between management, engineering and site teams helps keep project activities aligned.",
        icon: FiUsers,
    },
    {
        title: "Professional Responsibility",
        description:
            "Clear responsibilities and disciplined working practices support effective project execution.",
        icon: FiShield,
    },
    {
        title: "Shared Commitment",
        description:
            "A common focus on project requirements, quality and delivery guides the work of every team.",
        icon: FiTarget,
    },
];

const TeamValues = () => {
    return (
        <section className="bg-slate-50 py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        How We Work
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Working Together Towards Better Results
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {VALUES.map((value) => {
                        const Icon = value.icon;

                        return (
                            <div
                                key={value.title}
                                className="rounded-2xl border border-slate-200 bg-white p-8"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl text-cyan-700">
                                    <Icon />
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-slate-900">
                                    {value.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {value.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TeamValues;
