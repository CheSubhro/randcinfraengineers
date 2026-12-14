
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FiShield,
    FiLock,
    FiDatabase,
    FiEye,
    FiMail,
    FiGlobe,
    FiChevronRight,
} from "react-icons/fi";

const PRIVACY_SECTIONS = [
    {
        id: "introduction",
        title: "1. Introduction",
        content: [
            "R&C Infra Engineers (\"we\", \"our\", or \"us\") respects your privacy and is committed to protecting the personal information you share through this website.",
            "This Privacy Policy explains what information may be collected, how it may be used, how it is protected, and what choices you may have when using our website.",
        ],
    },
    {
        id: "information",
        title: "2. Information We Collect",
        content: [
            "We may collect information that you voluntarily provide when contacting us or submitting an enquiry through our website.",
        ],
        bullets: [
            "Name and contact details.",
            "Email address and phone number.",
            "Company or organization name, if provided.",
            "Project requirements and enquiry messages.",
            "Any other information you voluntarily include in your communication.",
        ],
        footer: "Depending on website configuration, basic technical information such as browser type, device information, IP address, and website usage data may also be collected.",
    },
    {
        id: "usage",
        title: "3. How We Use Your Information",
        content: [
            "Information collected through this website may be used for the following purposes:",
        ],
        bullets: [
            "To respond to enquiries and requests.",
            "To communicate about services and potential projects.",
            "To understand and improve our website and services.",
            "To maintain website security and prevent misuse.",
            "To comply with applicable legal obligations.",
        ],
    },
    {
        id: "cookies",
        title: "4. Cookies and Website Technologies",
        content: [
            "Our website may use cookies or similar technologies to support essential website functionality, understand visitor activity, and improve user experience.",
            "You can manage or disable cookies through your browser settings. Disabling certain cookies may affect some website features.",
        ],
    },
    {
        id: "sharing",
        title: "5. Sharing of Information",
        content: [
            "We do not intend to sell your personal information. Information may be shared only where reasonably necessary for legitimate business or legal purposes, such as:",
        ],
        bullets: [
            "With service providers who help operate or maintain the website.",
            "Where required by applicable law or a lawful request.",
            "To protect our rights, website security, or the safety of others.",
        ],
    },
    {
        id: "security",
        title: "6. Data Security",
        content: [
            "We take reasonable measures designed to protect information against unauthorized access, alteration, disclosure, or destruction.",
            "However, no method of transmission or electronic storage is completely secure. We cannot guarantee absolute security of information transmitted over the internet.",
        ],
    },
    {
        id: "retention",
        title: "7. Data Retention",
        content: [
            "We retain personal information only for as long as reasonably necessary for the purpose for which it was collected, to respond to enquiries, meet business requirements, or comply with applicable legal obligations.",
        ],
    },
    {
        id: "third-party",
        title: "8. Third-Party Websites",
        content: [
            "Our website may contain links to external websites or third-party services. Those websites operate under their own privacy policies and practices.",
            "We are not responsible for the privacy practices or content of third-party websites. We encourage you to review their policies before sharing personal information.",
        ],
    },
    {
        id: "rights",
        title: "9. Your Privacy Choices",
        content: [
            "Subject to applicable law, you may contact us to request access to, correction of, or deletion of personal information you have shared with us.",
            "We may need to verify your identity before processing such requests. Certain information may need to be retained where required by law or for legitimate business purposes.",
        ],
    },
    {
        id: "children",
        title: "10. Children's Privacy",
        content: [
            "This website is intended for a general audience and is not specifically directed at children. We do not knowingly seek to collect personal information from children through this website.",
        ],
    },
    {
        id: "changes",
        title: "11. Changes to This Privacy Policy",
        content: [
            "We may update this Privacy Policy from time to time to reflect changes in our website, business practices, or applicable legal requirements.",
            "Any updated version will be published on this page. We encourage visitors to review this page periodically.",
        ],
    },
    {
        id: "contact",
        title: "12. Contact Us",
        content: [
            "If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us through our Contact Us page.",
        ],
    },
];

const PrivacyPolicy = () => {
    const [activeSection, setActiveSection] = useState("introduction");

    const handleSectionClick = (id) => {
        setActiveSection(id);

        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero */}
            <section className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
                <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                        <FiShield />
                        Your Privacy Matters
                    </div>

                    <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Privacy <span className="text-cyan-400">Policy</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                        Learn how R&C Infra Engineers collects, uses, and
                        protects information when you visit our website or
                        contact us.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                        <Link to="/" className="transition hover:text-cyan-400">
                            Home
                        </Link>
                        <FiChevronRight />
                        <span className="text-cyan-400">Privacy Policy</span>
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section className="px-4 pt-12 sm:px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
                    {[
                        {
                            icon: FiLock,
                            title: "Information Protection",
                            description:
                                "We aim to handle the information you share responsibly.",
                        },
                        {
                            icon: FiDatabase,
                            title: "Limited Data Use",
                            description:
                                "Information is used for relevant business and communication purposes.",
                        },
                        {
                            icon: FiEye,
                            title: "Transparency",
                            description:
                                "Understand how information may be collected and used.",
                        },
                    ].map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-600">
                                    <Icon />
                                </div>

                                <h3 className="text-lg font-semibold text-slate-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Policy Content */}
            <section className="px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[280px_1fr]">
                    {/* Table of Contents */}
                    <aside className="h-fit lg:sticky lg:top-24">
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <h2 className="mb-4 text-base font-semibold text-slate-900">
                                On This Page
                            </h2>

                            <nav className="flex flex-col gap-1">
                                {PRIVACY_SECTIONS.map((section) => (
                                    <button
                                        key={section.id}
                                        type="button"
                                        onClick={() =>
                                            handleSectionClick(section.id)
                                        }
                                        className={`rounded-lg px-3 py-2.5 text-left text-sm transition ${activeSection === section.id
                                                ? "bg-cyan-50 font-semibold text-cyan-700"
                                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                            }`}
                                    >
                                        {section.title}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="mt-5 rounded-2xl bg-slate-900 p-5 text-white">
                            <FiMail className="mb-3 text-2xl text-cyan-400" />

                            <h3 className="font-semibold">
                                Have a Privacy Question?
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-300">
                                Get in touch with us if you have any questions
                                about your information.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                            >
                                Contact Us <FiChevronRight />
                            </Link>
                        </div>
                    </aside>

                    {/* Sections */}
                    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                        <div className="mb-10 border-b border-slate-200 pb-8">
                            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-cyan-700">
                                <FiGlobe />
                                Website Privacy Information
                            </div>

                            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                                Your Information, Our Responsibility
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                This policy applies to information collected
                                through the R&C Infra Engineers website.
                            </p>

                            <p className="mt-3 text-xs text-slate-400">
                                Last updated: [Add publication date]
                            </p>
                        </div>

                        <div className="space-y-10">
                            {PRIVACY_SECTIONS.map((section) => (
                                <article
                                    key={section.id}
                                    id={section.id}
                                    className="scroll-mt-28"
                                >
                                    <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                                        {section.title}
                                    </h3>

                                    <div className="mt-4 space-y-3">
                                        {section.content?.map((paragraph, index) => (
                                            <p
                                                key={index}
                                                className="text-sm leading-8 text-slate-600"
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>

                                    {section.bullets && (
                                        <ul className="mt-4 space-y-3 pl-5">
                                            {section.bullets.map((bullet, index) => (
                                                <li
                                                    key={index}
                                                    className="list-disc pl-1 text-sm leading-7 text-slate-600 marker:text-cyan-600"
                                                >
                                                    {bullet}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {section.footer && (
                                        <p className="mt-4 text-sm leading-8 text-slate-600">
                                            {section.footer}
                                        </p>
                                    )}
                                </article>
                            ))}
                        </div>

                        <div className="mt-12 rounded-xl border border-cyan-100 bg-cyan-50 p-6">
                            <h3 className="font-semibold text-slate-900">
                                Need More Information?
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                Please visit our Contact Us page to send us
                                your privacy-related questions or requests.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                            >
                                Contact Our Team
                                <FiChevronRight />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
