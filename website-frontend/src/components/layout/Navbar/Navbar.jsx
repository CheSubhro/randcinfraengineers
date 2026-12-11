import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    FiArrowUpRight,
    FiBriefcase,
    FiEdit3,
    FiFolder,
    FiHome,
    FiMenu,
    FiTool,
    FiUser,
    FiUsers,
    FiX,
} from "react-icons/fi";

const LOGO_IMAGE_SRC = "/images/rc-infra-logo.png";

const NAV_LINKS = [
    { label: "Home", to: "/", end: true, icon: FiHome },
    { label: "About Us", to: "/about", icon: FiUser },
    { label: "Services", to: "/services", icon: FiTool },
    { label: "Projects", to: "/projects", icon: FiFolder },
    { label: "Our Team", to: "/team", icon: FiUsers },
    { label: "Blog", to: "/blog", icon: FiEdit3 },
    { label: "Careers", to: "/careers", icon: FiBriefcase },
];

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                {/* Brand Logo + Tagline */}
                <Link
                    to="/"
                    onClick={closeMobileMenu}
                    className="group flex shrink-0 items-center gap-3"
                >
                    {!logoError ? (
                        <img
                            src={LOGO_IMAGE_SRC}
                            alt="R&C Infra logo"
                            onError={() => setLogoError(true)}
                            className="h-12 w-auto max-w-[68px] object-contain"
                        />
                    ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-sky-900 to-amber-700 text-base font-extrabold tracking-tight text-white shadow-sm">
                            R&amp;C
                        </div>
                    )}

                    <div className="border-l border-slate-200 pl-3 leading-none">
                        <span className="block text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">
                            R&amp;C INFRA
                        </span>
                        <span className="mt-1 block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-slate-600 sm:text-[10px]">
                            Engineering &amp; Infrastructure Excellence
                        </span>
                    </div>
                </Link>

                {/* Desktop Clean Icon Menu */}
                <nav
                    aria-label="Primary navigation"
                    className="hidden items-center gap-1 xl:gap-1.5 lg:flex"
                >
                    {NAV_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                    `group flex flex-col items-center justify-center rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 ${isActive
                                        ? "bg-sky-50 font-semibold text-sky-900 ring-1 ring-sky-200/80"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-sky-900"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <Icon
                                            className={`mb-1 text-[15px] transition-colors duration-150 ${isActive
                                                    ? "text-amber-600"
                                                    : "text-slate-400 group-hover:text-sky-800"
                                                }`}
                                        />
                                        <span className="whitespace-nowrap">{item.label}</span>
                                    </>
                                )}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Desktop Contact CTA */}
                <div className="hidden shrink-0 lg:block">
                    <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-950 via-sky-900 to-sky-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-amber-500/40 transition-colors duration-150 hover:from-sky-900 hover:to-sky-700"
                    >
                        <span>Contact Us</span>
                        <FiArrowUpRight className="text-base text-amber-300" />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMobileMenuOpen((previous) => !previous)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-100 lg:hidden"
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                >
                    {mobileMenuOpen ? (
                        <FiX className="text-xl" />
                    ) : (
                        <FiMenu className="text-xl" />
                    )}
                </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg sm:px-6 lg:hidden">
                    <nav
                        aria-label="Mobile navigation"
                        className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3"
                    >
                        {NAV_LINKS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    end={item.end}
                                    onClick={closeMobileMenu}
                                    className={({ isActive }) =>
                                        `flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-sm font-medium transition-colors ${isActive
                                            ? "border-sky-200 bg-sky-50 font-semibold text-sky-900"
                                            : "border-slate-100 bg-slate-50/60 text-slate-700 hover:border-sky-100 hover:bg-sky-50/50 hover:text-sky-900"
                                        }`
                                    }
                                >
                                    <Icon className="shrink-0 text-base text-amber-600" />
                                    <span className="truncate">{item.label}</span>
                                </NavLink>
                            );
                        })}

                        <Link
                            to="/contact"
                            onClick={closeMobileMenu}
                            className="col-span-2 mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-sky-950 to-sky-800 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-amber-500/40 sm:col-span-3"
                        >
                            <span>Contact Us</span>
                            <FiArrowUpRight className="text-base text-amber-300" />
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}