
import { FiMapPin } from "react-icons/fi";

const ContactLocation = () => {
    return (
        <section className="bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-6 md:px-10">
                <div className="mb-10">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">
                        Find Us
                    </span>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Our Office Location
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                        Visit our office or get in touch to discuss your
                        infrastructure and construction requirements.
                    </p>
                </div>

                <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 p-8">
                    <div className="max-w-md text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl text-cyan-700 shadow-sm">
                            <FiMapPin />
                        </div>

                        <h3 className="mt-6 text-xl font-bold text-slate-900">
                            Office Map Coming Soon
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                            The verified office address and Google Maps
                            location will be added here once the company
                            location details are confirmed.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactLocation;
