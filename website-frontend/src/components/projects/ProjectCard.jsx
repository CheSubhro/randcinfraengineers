
import {
    FiArrowUpRight,
    FiMapPin,
} from "react-icons/fi";

const ProjectCard = ({ project }) => {
    const Icon = project.icon;

    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div
                className={`relative flex h-56 items-center justify-center overflow-hidden ${project.background}`}
            >
                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />
                <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-white/20" />

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    {project.category}
                </span>

                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-110">
                    <Icon size={42} strokeWidth={1.5} />
                </div>

                <span className="absolute bottom-5 right-5 text-xs font-semibold uppercase tracking-widest text-white/70">
                    R&C Infra
                </span>
            </div>

            <div className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${project.status === "Completed"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                    >
                        {project.status}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                        <FiMapPin />
                        {project.location}
                    </span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-700">
                    {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                    {project.description}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                        Project Showcase
                        <FiArrowUpRight />
                    </span>
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
