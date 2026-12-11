
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
    { label: "Home", to: "/", end: true },
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Our Team", to: "/team" },
    { label: "Blog", to: "/blog" },
    { label: "Careers", to: "/careers" },
];

const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors duration-200 ${isActive
        ? "text-blue-700"
        : "text-slate-700 hover:text-blue-700"
    }`;

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Brand */}
                <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className="flex shrink-0 items-center gap-3"
                >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-900 text-white">
                        <span className="text-lg font-bold tracking-tight">
                            R&C
                        </span>
                    </div>

                    <div className="leading-tight">
                        <span className="block text-lg font-bold tracking-tight text-slate-900">
                            R&C Infra
                        </span>
                        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Engineers
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-7 lg:flex">
                    {NAV_LINKS.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={navLinkClass}
                        >
                            {({ isActive }) => (
                                <>
                                    {item.label}
                                    {isActive && (
                                        <span className="absolute -bottom-[29px] left-0 h-0.5 w-full bg-blue-700" />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Desktop Contact Button */}
                <div className="hidden lg:block">
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-md bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                    >
                        Contact Us
                        <FiArrowUpRight className="text-lg" />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((previous) => !previous)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-800 transition-colors hover:bg-slate-100 lg:hidden"
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? (
                        <FiX className="text-2xl" />
                    ) : (
                        <FiMenu className="text-2xl" />
                    )}
                </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="border-t border-slate-200 bg-white px-4 py-5 shadow-lg lg:hidden sm:px-6">
                    <nav className="mx-auto flex max-w-7xl flex-col">
                        {NAV_LINKS.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    `border-b border-slate-100 py-3 text-sm font-medium transition-colors ${isActive
                                        ? "text-blue-700"
                                        : "text-slate-700 hover:text-blue-700"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}

                        <Link
                            to="/contact"
                            onClick={closeMobileMenu}
                            className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-blue-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                        >
                            Contact Us
                            <FiArrowUpRight className="text-lg" />
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
