
import { Link } from "react-router-dom";
import {
    FiFileText,
    FiShield,
    FiGlobe,
    FiMail,
} from "react-icons/fi";

const TERMS_SECTIONS = [
    {
        id: "acceptance",
        title: "1. Acceptance of Terms",
        content: [
            "By accessing or using this website, you acknowledge that you have read and understood these Terms & Conditions.",
            "If you do not agree with any part of these terms, please discontinue using the website.",
        ],
    },
    {
        id: "website-information",
        title: "2. Website Information",
        content: [
            "The information provided on this website is intended for general informational purposes relating to R&C Infra Engineers and its activities.",
            "While reasonable efforts may be made to keep the information accurate and updated, website content may be changed, revised or removed without prior notice.",
            "Descriptions of services, capabilities, projects and other information should not be treated as a binding offer, guarantee or contractual commitment unless separately confirmed in writing.",
        ],
    },
    {
        id: "services",
        title: "3. Services and Enquiries",
        content: [
            "Information about construction, engineering and infrastructure services on this website is provided for general reference.",
            "Submitting an enquiry through the website does not automatically create a contract, business relationship or obligation to provide services.",
            "Any project engagement, scope of work, pricing, timelines, specifications and responsibilities will be governed by a separate written agreement between the relevant parties.",
        ],
    },
    {
        id: "intellectual-property",
        title: "4. Intellectual Property",
        content: [
            "Unless otherwise stated, website text, design elements, graphics, logos, photographs and other materials may be protected by applicable intellectual property laws.",
            "You may not reproduce, distribute, modify, republish or commercially use website materials without obtaining appropriate prior permission from the relevant rights holder.",
            "Third-party names, logos and materials remain the property of their respective owners.",
        ],
    },
    {
        id: "user-responsibilities",
        title: "5. User Responsibilities",
        content: [
            "You agree to use this website only for lawful purposes.",
            "You must not attempt to disrupt website operations, gain unauthorized access to systems, introduce malicious code or misuse any contact or enquiry facility.",
            "Information submitted through website forms should be accurate, lawful and relevant to the purpose of the enquiry.",
        ],
    },
    {
        id: "third-party-links",
        title: "6. Third-Party Links",
        content: [
            "This website may contain links to external websites or third-party resources for convenience or additional information.",
            "R&C Infra Engineers does not control external websites and is not responsible for their content, availability, privacy practices or terms of use.",
            "Accessing third-party websites is at your own discretion and subject to their respective terms and policies.",
        ],
    },
    {
        id: "liability",
        title: "7. Limitation of Liability",
        content: [
            "To the extent permitted by applicable law, R&C Infra Engineers shall not be responsible for losses arising solely from reliance on general website information, temporary website unavailability or the use of external links.",
            "Nothing in these terms is intended to exclude or limit liability where such exclusion or limitation is not permitted by applicable law.",
            "Project-specific rights, obligations, warranties and liabilities, where applicable, will be governed by the relevant written agreement.",
        ],
    },
    {
        id: "privacy",
        title: "8. Privacy and Personal Information",
        content: [
            "Personal information submitted through the website may be used to respond to enquiries and communicate about relevant business matters.",
            "Personal information should be handled in accordance with the applicable privacy requirements and the website's Privacy Policy.",
            "Please do not submit passwords, financial credentials or other sensitive information through general enquiry forms.",
        ],
    },
    {
        id: "changes",
        title: "9. Changes to These Terms",
        content: [
            "These Terms & Conditions may be updated from time to time to reflect changes in website operations, business practices or applicable legal requirements.",
            "The revised version will be published on this page with an updated effective date. Continued use of the website after publication of changes indicates that you have had an opportunity to review the revised terms.",
        ],
    },
    {
        id: "governing-law",
        title: "10. Governing Law and Jurisdiction",
        content: [
            "These terms shall be interpreted in accordance with the laws applicable to the relevant business relationship.",
            "The appropriate jurisdiction for any dispute should be specified and confirmed by the company before publication of this page.",
        ],
    },
];

const TermsConditions = () => {
    return (
        <>
            {/* Hero */}
            <section className="relative overflow-hidden bg-slate-950 text-white">
                <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
                <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-300">
                        <FiFileText className="text-cyan-400" />
                        Website Legal Information
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Terms &
                        <span className="text-cyan-400"> Conditions</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
                        Please read these terms carefully before using the
                        R&C Infra Engineers website.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        <span>R&C Infra Engineers</span>
                        <span className="h-1 w-1 rounded-full bg-cyan-400" />
                        <span>Effective date: To be confirmed</span>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="bg-slate-50 py-12">
                <div className="mx-auto grid max-w-7xl gap-5 px-6 md:grid-cols-3 md:px-10">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <FiShield className="text-2xl text-cyan-700" />
                        <h2 className="mt-4 font-bold text-slate-900">
                            Responsible Use
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                            Use this website lawfully and responsibly.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <FiGlobe className="text-2xl text-cyan-700" />
                        <h2 className="mt-4 font-bold text-slate-900">
                            Website Information
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                            Website content is provided for general
                            informational purposes.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                        <FiFileText className="text-2xl text-cyan-700" />
                        <h2 className="mt-4 font-bold text-slate-900">
                            Clear Agreements
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                            Project-specific terms require separate written
                            agreements.
                        </p>
                    </div>
                </div>
            </section>

            {/* Terms Content */}
            <section className="bg-white py-16 md:py-20">
                <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 md:px-10 lg:grid-cols-[280px_1fr]">
                    {/* Table of Contents */}
                    <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-24">
                        <h2 className="font-bold text-slate-900">
                            On This Page
                        </h2>

                        <nav className="mt-5 space-y-3">
                            {TERMS_SECTIONS.map((section) => (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    className="block text-sm leading-6 text-slate-600 transition hover:text-cyan-700"
                                >
                                    {section.title}
                                </a>
                            ))}
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <div className="min-w-0">
                        <div className="mb-10">
                            <h2 className="text-2xl font-bold text-slate-900">
                                General Terms of Website Use
                            </h2>

                            <p className="mt-4 text-sm leading-8 text-slate-600">
                                These Terms & Conditions describe the general
                                rules for accessing and using the R&C Infra
                                Engineers website. They do not replace any
                                separate agreement entered into for a specific
                                construction, engineering or infrastructure
                                project.
                            </p>
                        </div>

                        <div className="space-y-10">
                            {TERMS_SECTIONS.map((section) => (
                                <article
                                    key={section.id}
                                    id={section.id}
                                    className="scroll-mt-28 border-b border-slate-100 pb-9 last:border-0"
                                >
                                    <h3 className="text-xl font-bold text-slate-900">
                                        {section.title}
                                    </h3>

                                    <div className="mt-4 space-y-4">
                                        {section.content.map((paragraph, index) => (
                                            <p
                                                key={index}
                                                className="text-sm leading-8 text-slate-600"
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Contact */}
                        <div className="mt-10 rounded-2xl border border-cyan-100 bg-cyan-50 p-7">
                            <div className="flex items-center gap-3">
                                <FiMail className="text-2xl text-cyan-700" />
                                <h3 className="text-lg font-bold text-slate-900">
                                    Questions About These Terms?
                                </h3>
                            </div>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                If you have questions about these Terms &
                                Conditions, please contact R&C Infra Engineers
                                through the website contact page.
                            </p>

                            <Link
                                to="/contact"
                                className="mt-5 inline-flex items-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default TermsConditions;
