
import {
    FiBriefcase,
    FiCompass,
    FiTool,
    FiShield,
    FiCheckCircle,
} from "react-icons/fi";

const TEAM_GROUPS = [
    {
        number: "01",
        title: "Leadership & Management",
        subtitle: "Direction, Coordination & Project Governance",
        description:
            "The management function provides project direction, coordinates resources and supports communication between clients, consultants and execution teams.",
        responsibilities: [
            "Project planning and coordination",
            "Resource and schedule management",
            "Client and stakeholder communication",
            "Project monitoring and reporting",
        ],
        icon: FiBriefcase,
    },
    {
        number: "02",
        title: "Engineering & Design",
        subtitle: "Technical Planning & Engineering Solutions",
        description:
            "Engineering professionals contribute to technical planning, design coordination, site assessment and the practical development of infrastructure solutions.",
        responsibilities: [
            "Site surveys and technical assessment",
            "Structural and civil engineering coordination",
            "Drawing and design coordination",
            "Technical documentation",
        ],
        icon: FiCompass,
    },
    {
        number: "03",
        title: "Site Execution & Quality",
        subtitle: "Construction, Supervision & Quality Control",
        description:
            "Site execution teams coordinate construction activities and support supervision, quality checks and safe working practices throughout project delivery.",
        responsibilities: [
            "Site supervision and execution",
            "Work progress monitoring",
            "Material and workmanship checks",
            "Safety and quality coordination",
        ],
        icon: FiTool,
    },
];

const TeamGroups = () => {
    return (
        <section id="our-teams" className="bg-white py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Our Teams
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Different Expertise. One Shared Goal.
                    </h2>

                    <p className="mt-5 leading-8 text-slate-600">
                        Successful infrastructure projects require collaboration
                        across management, engineering and on-site execution.
                        Our team structure reflects these essential functions.
                    </p>
                </div>

                <div className="grid gap-7 lg:grid-cols-3">
                    {TEAM_GROUPS.map((team) => {
                        const Icon = team.icon;

                        return (
                            <article
                                key={team.number}
                                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-2xl text-cyan-700 transition group-hover:bg-cyan-500 group-hover:text-white">
                                        <Icon />
                                    </div>

                                    <span className="text-4xl font-bold text-slate-100">
                                        {team.number}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-slate-900">
                                    {team.title}
                                </h3>

                                <p className="mt-2 text-sm font-medium text-cyan-700">
                                    {team.subtitle}
                                </p>

                                <p className="mt-5 text-sm leading-7 text-slate-600">
                                    {team.description}
                                </p>

                                <div className="my-6 border-t border-slate-100" />

                                <h4 className="mb-4 text-sm font-bold text-slate-900">
                                    Key Responsibilities
                                </h4>

                                <ul className="space-y-3">
                                    {team.responsibilities.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                        >
                                            <FiCheckCircle className="mt-1 shrink-0 text-cyan-600" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TeamGroups;
