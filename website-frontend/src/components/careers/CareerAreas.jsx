
import {
    FiLayers,
    FiTool,
    FiMap,
    FiBriefcase,
    FiShield,
    FiSettings,
} from "react-icons/fi";

const CAREER_AREAS = [
    {
        title: "Civil Engineering",
        description:
            "Civil engineering, site assessment and infrastructure project support.",
        icon: FiLayers,
    },
    {
        title: "Site Supervision",
        description:
            "Construction supervision, work coordination and progress monitoring.",
        icon: FiTool,
    },
    {
        title: "Planning & Design",
        description:
            "Project planning, technical drawings and design coordination.",
        icon: FiMap,
    },
    {
        title: "Project Management",
        description:
            "Project coordination, documentation and resource management.",
        icon: FiBriefcase,
    },
    {
        title: "Quality & Safety",
        description:
            "Quality monitoring, inspection support and workplace safety coordination.",
        icon: FiShield,
    },
    {
        title: "Technical Support",
        description:
            "Technical operations, equipment coordination and project support.",
        icon: FiSettings,
    },
];

const CareerAreas = () => {
    return (
        <section className="bg-slate-50 py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mb-12">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Explore Career Areas
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Where Your Skills Can Contribute
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                        These are potential professional areas related to
                        infrastructure and construction work, not confirmed
                        current vacancies.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {CAREER_AREAS.map((area) => {
                        const Icon = area.icon;

                        return (
                            <article
                                key={area.title}
                                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-cyan-200 hover:shadow-lg"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xl text-cyan-700">
                                    <Icon />
                                </div>

                                <div>
                                    <h3 className="font-bold text-slate-900">
                                        {area.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        {area.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CareerAreas;
