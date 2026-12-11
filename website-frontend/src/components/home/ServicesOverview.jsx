import { Link } from "react-router-dom";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiBriefcase,
    FiDroplet,
    FiEdit3,
    FiLayers,
    FiSettings,
    FiTruck,
} from "react-icons/fi";

const services = [
    {
        id: 1,
        number: "01",
        slug: "bridges-flyovers",
        title: "Bridges & Flyovers",
        description:
            "Engineering and construction solutions for bridges, flyovers and essential connectivity infrastructure.",
        icon: FiLayers,
    },
    {
        id: 2,
        number: "02",
        slug: "highway-road-construction",
        title: "Highway & Road Construction",
        description:
            "Road development and construction solutions focused on connectivity, durability and quality.",
        icon: FiTruck,
    },
    {
        id: 3,
        number: "03",
        slug: "industrial-commercial-buildings",
        title: "Industrial & Commercial Buildings",
        description:
            "Construction solutions for industrial facilities, commercial spaces and functional buildings.",
        icon: FiBriefcase,
    },
    {
        id: 4,
        number: "04",
        slug: "structural-design-consultancy",
        title: "Structural Design & Consultancy",
        description:
            "Structural engineering, technical planning and consultancy for diverse project requirements.",
        icon: FiEdit3,
    },
    {
        id: 5,
        number: "05",
        slug: "turnkey-epc-projects",
        title: "Turnkey EPC Projects",
        description:
            "Integrated engineering, procurement and construction solutions for project delivery.",
        icon: FiSettings,
    },
    {
        id: 6,
        number: "06",
        slug: "water-supply-urban-infrastructure",
        title: "Water Supply & Urban Infrastructure",
        description:
            "Infrastructure solutions supporting water supply systems and urban development.",
        icon: FiDroplet,
    },
];

export default function ServicesOverview() {
    return (
        <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50/80 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-900">
                            <span className="h-2 w-2 rounded-full bg-amber-500" />
                            What We Build
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem]">
                            Our Core <span className="text-sky-900">Services.</span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                            From transportation infrastructure to industrial development,
                            explore our range of engineering and construction solutions.
                        </p>
                    </div>

                    <Link
                        to="/services"
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-sky-950 transition-colors duration-150 hover:border-sky-300 hover:bg-sky-50"
                    >
                        <span>View All Services</span>
                        <FiArrowUpRight className="text-base text-amber-600" />
                    </Link>
                </div>

                {/* Services Grid */}
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <Link
                                key={service.id}
                                to={`/services#${service.slug}`}
                                className="group relative flex min-h-[285px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-7 transition-colors duration-200 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-950/5 sm:p-8"
                            >
                                {/* Background Number */}
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-5 top-3 select-none text-6xl font-extrabold text-slate-100 transition-colors duration-200 group-hover:text-sky-50"
                                >
                                    {service.number}
                                </span>

                                {/* Icon */}
                                <div className="relative flex h-13 w-13 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-900 transition-colors duration-200 group-hover:border-sky-900 group-hover:bg-sky-950 group-hover:text-amber-400">
                                    <Icon className="text-2xl" />
                                </div>

                                {/* Content */}
                                <div className="relative mt-6">
                                    <h3 className="max-w-[280px] text-lg font-bold leading-snug text-slate-950 transition-colors duration-200 group-hover:text-sky-900">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Learn More */}
                                <div className="mt-auto pt-6">
                                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-sky-900 transition-colors duration-200 group-hover:text-amber-600">
                                        <span>Learn More</span>
                                        <FiArrowRight className="text-base" />
                                    </span>
                                </div>

                                {/* Bottom Accent Bar */}
                                <div
                                    aria-hidden="true"
                                    className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-sky-900 to-amber-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                                />
                            </Link>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-sky-900/40 bg-gradient-to-r from-slate-950 via-sky-950 to-sky-900 px-7 py-8 shadow-md sm:flex-row sm:items-center sm:px-10">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                            Start a Conversation
                        </p>
                        <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                            Have a Project in Mind?
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-slate-300">
                            Let&apos;s discuss your engineering and infrastructure
                            requirements.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition-colors duration-150 hover:bg-amber-400"
                    >
                        <span>Discuss Your Project</span>
                        <FiArrowUpRight className="text-lg" />
                    </Link>
                </div>
            </div>
        </section>
    );
}