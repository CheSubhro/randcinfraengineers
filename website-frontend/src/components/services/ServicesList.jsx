
import {
    FiMap,
    FiGitBranch,
    FiBriefcase,
    FiLayers,
    FiSettings,
    FiDroplet,
} from "react-icons/fi";

import ServiceCard from "./ServiceCard";

const SERVICES = [
    {
        title: "Bridges & Flyovers",
        description:
            "Infrastructure solutions for bridges, flyovers and elevated structures, with attention to structural requirements, site conditions and long-term usability.",
        capabilities: [
            "Bridge and flyover construction",
            "Foundation and structural works",
            "Culverts and drainage structures",
        ],
        icon: FiGitBranch,
        background: "bg-gradient-to-br from-blue-700 to-blue-950",
    },
    {
        title: "Highway & Road Construction",
        description:
            "Road and highway development solutions focused on dependable construction, proper groundwork and practical transportation infrastructure.",
        capabilities: [
            "Highway and road development",
            "Pavement and surfacing works",
            "Road improvement and rehabilitation",
        ],
        icon: FiMap,
        background: "bg-gradient-to-br from-slate-600 to-slate-950",
    },
    {
        title: "Industrial & Commercial Buildings",
        description:
            "Civil construction solutions for industrial and commercial spaces, planned around functional requirements and structural considerations.",
        capabilities: [
            "Industrial building construction",
            "Commercial civil works",
            "Structural and foundation works",
        ],
        icon: FiBriefcase,
        background: "bg-gradient-to-br from-indigo-600 to-indigo-950",
    },
    {
        title: "Structural Design & Consultancy",
        description:
            "Engineering and consultancy support for structural planning, design coordination and construction-related technical requirements.",
        capabilities: [
            "Structural design support",
            "Engineering consultancy",
            "Technical planning and coordination",
        ],
        icon: FiLayers,
        background: "bg-gradient-to-br from-cyan-700 to-slate-950",
    },
    {
        title: "Turnkey EPC Projects",
        description:
            "Integrated engineering, procurement and construction project solutions, coordinated around project scope and execution requirements.",
        capabilities: [
            "Engineering and project planning",
            "Procurement coordination",
            "Construction and execution",
        ],
        icon: FiSettings,
        background: "bg-gradient-to-br from-violet-700 to-slate-950",
    },
    {
        title: "Water Supply & Urban Infrastructure",
        description:
            "Infrastructure development solutions for water supply, drainage and essential urban utility systems.",
        capabilities: [
            "Water supply infrastructure",
            "Drainage and utility works",
            "Urban civil infrastructure",
        ],
        icon: FiDroplet,
        background: "bg-gradient-to-br from-teal-600 to-teal-950",
    },
];

const ServicesList = () => {
    return (
        <section id="our-services" className="bg-slate-50 py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
                <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
                        Our Expertise
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                        Our Engineering Services
                    </h2>

                    <p className="mt-5 text-sm leading-8 text-slate-600 md:text-base">
                        Explore our range of infrastructure and construction
                        services, designed to address different project needs
                        through practical engineering solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {SERVICES.map((service, index) => (
                        <ServiceCard
                            key={service.title}
                            service={service}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesList;
