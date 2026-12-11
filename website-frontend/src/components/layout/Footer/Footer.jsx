import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiChevronRight } from "react-icons/fi";

const LOGO_IMAGE_SRC = "/images/rc-infra-logo.png";

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Projects", to: "/projects" },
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
    const [logoError, setLogoError] = useState(false);
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
                    {/* Company Information */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link to="/" className="inline-flex items-center gap-3">
                            {!logoError ? (
                                <img
                                    src={LOGO_IMAGE_SRC}
                                    alt="R&C Infra logo"
                                    onError={() => setLogoError(true)}
                                    className="h-12 w-auto max-w-[68px] object-contain"
                                />
                            ) : (
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-sky-800 to-amber-600 text-base font-extrabold tracking-tight text-white shadow-sm">
                                    R&amp;C
                                </div>
                            )}

                            <div className="border-l border-slate-800 pl-3 leading-none">
                                <span className="block text-lg font-extrabold tracking-tight text-white sm:text-xl">
                                    R&amp;C INFRA
                                </span>
                                <span className="mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                                    Engineering &amp; Infrastructure Excellence
                                </span>
                            </div>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                            Delivering reliable civil engineering, structural design, and
                            modern infrastructure solutions with precision and integrity.
                        </p>

                        <Link
                            to="/about"
                            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 transition-colors duration-150 hover:text-amber-300"
                        >
                            <span>Learn More</span>
                            <FiArrowUpRight className="text-base" />
                        </Link>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-white">
                            <span className="h-4 w-1 rounded-full bg-amber-500" />
                            <span>Quick Links</span>
                        </h3>

                        <ul className="space-y-3">
                            {quickLinks.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-150 hover:text-white"
                                    >
                                        <FiChevronRight className="text-amber-500" />
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Important Links */}
                    <div>
                        <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-white">
                            <span className="h-4 w-1 rounded-full bg-amber-500" />
                            <span>Important Links</span>
                        </h3>

                        <ul className="space-y-3">
                            {importantLinks.map((item) => (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-150 hover:text-white"
                                    >
                                        <FiChevronRight className="text-amber-500" />
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact CTA */}
                    <div>
                        <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-white">
                            <span className="h-4 w-1 rounded-full bg-amber-500" />
                            <span>Get in Touch</span>
                        </h3>

                        <p className="text-sm leading-7 text-slate-400">
                            Have a question or want to discuss a project? Visit our contact
                            page to connect with our engineering team.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-900 via-sky-800 to-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-amber-500/40 transition-colors duration-150 hover:from-sky-800 hover:to-sky-600"
                        >
                            <span>Contact Our Team</span>
                            <FiArrowUpRight className="text-base text-amber-300" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-slate-800/90">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">
                    <p>
                        © {currentYear} R&amp;C Infra. All rights reserved.
                    </p>

                    <p>Engineering &amp; Infrastructure Excellence</p>
                </div>
            </div>
        </footer>
    );
}