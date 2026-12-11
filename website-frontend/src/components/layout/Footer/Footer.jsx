
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiChevronRight } from "react-icons/fi";

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Our Team", to: "/team" },
    { label: "Careers", to: "/careers" },
];

const importantLinks = [
    { label: "Blog & News", to: "/blog" },
    { label: "Contact Us", to: "/contact" },
    { label: "Privacy Policy", to: "/privacy-policy" },
    { label: "Terms & Conditions", to: "/terms-conditions" },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950 text-slate-300">

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Company Information */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-700 text-white">
                                <span className="text-lg font-bold">
                                    R&C
                                </span>
                            </div>

                            <div className="leading-tight">
                                <span className="block text-lg font-bold text-white">
                                    R&C Infra
                                </span>
                                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                                    Engineers
                                </span>
                            </div>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                            Welcome to R&C Infra Engineers. Explore our
                            services, projects and professional expertise
                            through our website.
                        </p>

                        <Link
                            to="/about"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                        >
                            Learn More
                            <FiArrowUpRight />
                        </Link>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-5 text-base font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            {quickLinks.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                                    >
                                        <FiChevronRight className="text-blue-500 transition-transform group-hover:translate-x-1" />
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Links */}
                    <div>
                        <h3 className="mb-5 text-base font-semibold text-white">
                            Important Links
                        </h3>

                        <ul className="space-y-3">
                            {importantLinks.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                                    >
                                        <FiChevronRight className="text-blue-500 transition-transform group-hover:translate-x-1" />
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact CTA */}
                    <div>
                        <h3 className="mb-5 text-base font-semibold text-white">
                            Get in Touch
                        </h3>

                        <p className="text-sm leading-7 text-slate-400">
                            Have a question or want to discuss a project?
                            Visit our contact page to get in touch with us.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-5 inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
                        >
                            Contact Our Team
                            <FiArrowUpRight className="text-lg" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-slate-800">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
                    <p>
                        © {currentYear} R&C Infra Engineers. All rights reserved.
                    </p>

                    <p>
                        Designed for R&C Infra Engineers
                    </p>
                </div>
            </div>
        </footer>
    );
}
