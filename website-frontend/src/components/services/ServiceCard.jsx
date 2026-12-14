
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

const ServiceCard = ({ service, index }) => {
    const Icon = service.icon;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
            <div
                className={`relative flex h-52 items-center justify-center overflow-hidden ${service.background}`}
            >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/20" />
                <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border border-white/20" />

                <span className="absolute left-5 top-5 text-sm font-bold text-white/70">
                    {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-110">
                    <Icon size={42} strokeWidth={1.5} />
                </div>

                <span className="absolute bottom-5 right-5 text-xs font-semibold uppercase tracking-widest text-white/70">
                    R&C Infra
                </span>
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-7">
                <h3 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-700">
                    {service.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {service.description}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Key Capabilities
                    </p>

                    <ul className="space-y-3">
                        {service.capabilities.map((capability) => (
                            <li
                                key={capability}
                                className="flex items-start gap-3 text-sm text-slate-600"
                            >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                                <span>{capability}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                >
                    Discuss This Service
                    <FiArrowUpRight size={18} />
                </Link>
            </div>
        </article>
    );
};

export default ServiceCard;
