
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiArrowUpRight,
    FiMapPin,
    FiCalendar,
    FiArrowRight,
} from "react-icons/fi";

const projects = [
    {
        id: 1,
        number: "01",
        title: "Bridge & Flyover Development",
        category: "Transportation Infrastructure",
        location: "Project Location",
        status: "Ongoing",
        description:
            "Infrastructure development involving structural engineering, construction planning and project execution.",
        specification: [
            "Structural Engineering",
            "Infrastructure Development",
        ],
        image: "/images/projects/project-01.jpg",
    },
    {
        id: 2,
        number: "02",
        title: "Highway & Road Construction",
        category: "Road Infrastructure",
        location: "Project Location",
        status: "Completed",
        description:
            "Road infrastructure development focused on connectivity, construction quality and durable execution.",
        specification: [
            "Road Construction",
            "Civil Engineering",
        ],
        image: "/images/projects/project-02.jpg",
    },
    {
        id: 3,
        number: "03",
        title: "Industrial Building Development",
        category: "Industrial Construction",
        location: "Project Location",
        status: "Completed",
        description:
            "Industrial construction project involving building development and engineering coordination.",
        specification: [
            "Building Construction",
            "Project Execution",
        ],
        image: "/images/projects/project-03.jpg",
    },
];

function ProjectCard({ project }) {
    const [imageLoaded, setImageLoaded] = useState(true);

    const isCompleted = project.status === "Completed";

    return (
        <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Project Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                {imageLoaded ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={() => setImageLoaded(false)}
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-blue-950 text-center text-white">
                        <span className="text-5xl font-bold text-white/20">
                            {project.number}
                        </span>
                        <p className="mt-3 text-sm font-semibold">
                            Project Image
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                            Image will be updated
                        </p>
                    </div>
                )}

                {/* Status Badge */}
                <div className="absolute left-4 top-4">
                    <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold shadow-sm ${isCompleted
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-900"
                            }`}
                    >
                        <span
                            className={`h-2 w-2 rounded-full ${isCompleted
                                    ? "bg-emerald-600"
                                    : "bg-amber-600"
                                }`}
                        />
                        {project.status}
                    </span>
                </div>

                <span className="absolute bottom-4 right-4 text-5xl font-bold text-white/70 drop-shadow-lg">
                    {project.number}
                </span>
            </div>

            {/* Project Information */}
            <div className="p-6 sm:p-7">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-blue-800">
                    {project.category}
                </span>

                <h3 className="mt-3 text-xl font-bold leading-snug text-slate-950 transition-colors group-hover:text-blue-900">
                    {project.title}
                </h3>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                    <FiMapPin className="shrink-0 text-blue-800" />
                    {project.location}
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                    {project.description}
                </p>

                {/* Specifications */}
                <div className="mt-5 flex flex-wrap gap-2">
                    {project.specification.map((item) => (
                        <span
                            key={item}
                            className="rounded-md bg-slate-100 px-3 py-2 text-[11px] font-medium text-slate-600"
                        >
                            {item}
                        </span>
                    ))}
                </div>

                {/* Project Link */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 text-sm font-bold text-blue-900 transition-all hover:gap-3"
                    >
                        View Project
                        <FiArrowRight />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function FeaturedProjects() {
    return (
        <section className="overflow-hidden bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
                            <span className="h-2 w-2 rounded-full bg-amber-500" />
                            Proof of Work
                        </span>

                        <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                            Our Featured
                            <span className="text-blue-800"> Projects.</span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-8 text-slate-600 sm:text-base">
                            Explore our project portfolio across
                            infrastructure, construction and engineering.
                            Every project represents a commitment to
                            thoughtful planning and quality execution.
                        </p>
                    </div>

                    <Link
                        to="/projects"
                        className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-900 transition hover:text-amber-600"
                    >
                        Explore All Projects
                        <FiArrowUpRight className="text-lg" />
                    </Link>
                </div>

                {/* Project Grid */}
                <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-14 rounded-2xl bg-slate-950 px-7 py-9 sm:px-10">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                                Let's Build Together
                            </span>

                            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                                Have a Project to Discuss?
                            </h3>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
                                Connect with our team to discuss your
                                engineering and infrastructure requirements.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-amber-500 px-6 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
                        >
                            Start a Conversation
                            <FiArrowUpRight className="text-lg" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
