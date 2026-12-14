
import {
    FiBookOpen,
    FiUsers,
    FiTarget,
    FiTrendingUp,
} from "react-icons/fi";

const BENEFITS = [
    {
        title: "Professional Development",
        description:
            "Opportunities to develop technical knowledge and strengthen professional capabilities.",
        icon: FiBookOpen,
    },
    {
        title: "Team Collaboration",
        description:
            "Work across different functions and contribute to coordinated project activities.",
        icon: FiUsers,
    },
    {
        title: "Practical Experience",
        description:
            "Gain exposure to engineering, construction and infrastructure-related work.",
        icon: FiTarget,
    },
    {
        title: "Career Growth",
        description:
            "Build experience through responsibilities aligned with your skills and role.",
        icon: FiTrendingUp,
    },
];

const WhyJoinUs = () => {
    return (
        <section className="bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Why Work With Us
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Grow Through Meaningful Work
                    </h2>

                    <p className="mt-5 leading-8 text-slate-600">
                        Infrastructure development brings together different
                        skills and disciplines. Explore the professional
                        opportunities that this field can offer.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {BENEFITS.map((benefit) => {
                        const Icon = benefit.icon;

                        return (
                            <article
                                key={benefit.title}
                                className="rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-50 text-2xl text-cyan-700">
                                    <Icon />
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-slate-900">
                                    {benefit.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {benefit.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyJoinUs;
