
import { useState } from "react";
import {
    FiMap,
    FiGitBranch,
    FiBriefcase,
    FiLayers,
    FiDroplet,
} from "react-icons/fi";

import ProjectCard from "./ProjectCard";

const FILTERS = [
    "All Projects",
    "Roads",
    "Bridges",
    "Buildings",
    "Infrastructure",
];

const PROJECTS = [
    {
        id: 1,
        title: "Highway Development Project",
        category: "Roads",
        location: "Project Location",
        status: "Completed",
        description:
            "A showcase of highway development, including road preparation, pavement construction and transportation infrastructure.",
        icon: FiMap,
        background: "bg-gradient-to-br from-slate-600 to-slate-950",
    },
    {
        id: 2,
        title: "Bridge & Flyover Development",
        category: "Bridges",
        location: "Project Location",
        status: "Ongoing",
        description:
            "A bridge infrastructure concept highlighting structural works, foundation planning and connectivity development.",
        icon: FiGitBranch,
        background: "bg-gradient-to-br from-blue-700 to-blue-950",
    },
    {
        id: 3,
        title: "Industrial Building Construction",
        category: "Buildings",
        location: "Project Location",
        status: "Completed",
        description:
            "An industrial construction showcase focused on functional building spaces and civil engineering requirements.",
        icon: FiBriefcase,
        background: "bg-gradient-to-br from-indigo-600 to-indigo-950",
    },
    {
        id: 4,
        title: "Structural Engineering Works",
        category: "Infrastructure",
        location: "Project Location",
        status: "Ongoing",
        description:
            "A structural engineering showcase covering foundations, reinforced concrete works and construction coordination.",
        icon: FiLayers,
        background: "bg-gradient-to-br from-cyan-700 to-slate-950",
    },
    {
        id: 5,
        title: "Urban Water Supply Development",
        category: "Infrastructure",
        location: "Project Location",
        status: "Completed",
        description:
            "A water infrastructure showcase featuring utility networks, water supply systems and supporting civil works.",
        icon: FiDroplet,
        background: "bg-gradient-to-br from-teal-600 to-teal-950",
    },
    {
        id: 6,
        title: "Road Improvement & Rehabilitation",
        category: "Roads",
        location: "Project Location",
        status: "Ongoing",
        description:
            "A road improvement showcase covering rehabilitation, pavement upgrades and supporting infrastructure works.",
        icon: FiMap,
        background: "bg-gradient-to-br from-violet-700 to-slate-950",
    },
];

const ProjectsList = () => {
    const [activeFilter, setActiveFilter] = useState("All Projects");

    const filteredProjects =
        activeFilter === "All Projects"
            ? PROJECTS
            : PROJECTS.filter(
                (project) => project.category === activeFilter
            );

    return (
        <section
            id="project-list"
            className="bg-slate-50 py-16 md:py-24"
        >
            <div className="mx-auto max-w-7xl px-5 md:px-8">
                <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
                        Project Showcase
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                        Our Projects
                    </h2>

                    <p className="mt-5 text-sm leading-8 text-slate-600 md:text-base">
                        A selection of project showcases representing
                        different areas of infrastructure and engineering.
                    </p>
                </div>

                <div className="mb-10 flex flex-wrap justify-center gap-2.5">
                    {FILTERS.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-full px-5 py-2.5 text-xs font-semibold transition sm:text-sm ${activeFilter === filter
                                    ? "bg-blue-700 text-white shadow-md shadow-blue-700/20"
                                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <p className="py-12 text-center text-sm text-slate-500">
                        No projects found in this category.
                    </p>
                )}
            </div>
        </section>
    );
};

export default ProjectsList;
