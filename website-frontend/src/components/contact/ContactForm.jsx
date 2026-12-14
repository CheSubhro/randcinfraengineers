
import { useState } from "react";
import { FiSend } from "react-icons/fi";

const INITIAL_FORM = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

const ContactForm = () => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [notice, setNotice] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));

        setNotice("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        // Backend contact endpoint is not connected yet.
        setNotice(
            "Your form is ready, but message submission has not been connected yet. Please use the verified company contact details."
        );
    };

    return (
        <section id="contact-form" className="bg-slate-50 py-20 md:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Send an Enquiry
                    </span>

                    <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                        Tell Us What You Have in Mind
                    </h2>

                    <p className="mt-5 text-sm leading-8 text-slate-600">
                        Fill in the form with your contact information and
                        project details. Once the backend submission endpoint
                        is connected, enquiries can be delivered to the
                        company for follow-up.
                    </p>

                    <div className="mt-8 rounded-2xl border border-cyan-100 bg-cyan-50 p-6">
                        <h3 className="font-bold text-slate-900">
                            Helpful Information
                        </h3>

                        <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                            <li>• Briefly describe your project.</li>
                            <li>• Include the project location if available.</li>
                            <li>• Provide a valid email or phone number.</li>
                            <li>• Mention any specific requirements.</li>
                        </ul>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="contact-name"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Full Name *
                            </label>

                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-email"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Email Address *
                            </label>

                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-phone"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Phone Number
                            </label>

                            <input
                                id="contact-phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                autoComplete="tel"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="contact-subject"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Subject *
                            </label>

                            <input
                                id="contact-subject"
                                name="subject"
                                type="text"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="What is your enquiry about?"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                            />
                        </div>
                    </div>

                    <div className="mt-5">
                        <label
                            htmlFor="contact-message"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                            Your Message *
                        </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Describe your project or enquiry..."
                            rows={6}
                            required
                            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                        />
                    </div>

                    {notice && (
                        <div
                            role="status"
                            aria-live="polite"
                            className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800"
                        >
                            {notice}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-700 sm:w-auto"
                    >
                        Submit Enquiry
                        <FiSend />
                    </button>

                    <p className="mt-4 text-xs leading-6 text-slate-500">
                        * Required fields. This form is currently a frontend
                        preview and does not send or store messages.
                    </p>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
