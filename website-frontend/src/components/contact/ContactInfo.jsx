
import {
    FiMapPin,
    FiPhone,
    FiMail,
    FiClock,
} from "react-icons/fi";

const CONTACT_DETAILS = [
    {
        title: "Office Address",
        value: "Add your registered office address",
        note: "Office location will be updated soon.",
        icon: FiMapPin,
    },
    {
        title: "Phone Number",
        value: "Add your official phone number",
        note: "Use your verified business contact number.",
        icon: FiPhone,
    },
    {
        title: "Email Address",
        value: "Add your official email address",
        note: "Use your verified business email.",
        icon: FiMail,
    },
    {
        title: "Working Hours",
        value: "Add your office working hours",
        note: "Confirm weekly working days and holidays.",
        icon: FiClock,
    },
];

const ContactInfo = () => {
    return (
        <section className="bg-white py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mb-10">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Contact Information
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                        We'd Be Happy to Hear From You
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                        Use the contact details below to reach our team.
                        Replace the sample values with verified company
                        information before publishing the website.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {CONTACT_DETAILS.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-700">
                                    <Icon />
                                </div>

                                <h3 className="mt-5 font-bold text-slate-900">
                                    {item.title}
                                </h3>

                                <p className="mt-3 break-words text-sm font-semibold text-slate-700">
                                    {item.value}
                                </p>

                                <p className="mt-2 text-xs leading-6 text-slate-500">
                                    {item.note}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ContactInfo;
