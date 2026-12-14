
import { Link } from "react-router-dom";
import {
    FiAlertTriangle,
    FiArrowLeft,
    FiArrowRight,
    FiHome,
} from "react-icons/fi";

const NotFound = () => {
    return (
        <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
            {/* Background Decoration */}
            <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative mx-auto w-full max-w-3xl text-center">
                {/* Icon */}
                <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
                    <FiAlertTriangle className="text-4xl" />
                </div>

                {/* Error Code */}
                <h1 className="text-8xl font-bold tracking-tighter text-cyan-400 sm:text-9xl">
                    404
                </h1>

                <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-cyan-400" />

                {/* Content */}
                <h2 className="mt-8 text-2xl font-bold tracking-tight sm:text-4xl">
                    Page Not Found
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
                    Sorry! The page you are looking for may have been moved,
                    deleted, or the URL may be incorrect.
                    Let's get you back on track.
                </p>

                {/* Buttons */}
                <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                        <FiHome />
                        Back to Home
                        <FiArrowRight />
                    </Link>

                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-white/5"
                    >
                        <FiArrowLeft />
                        Go Back
                    </button>
                </div>

                {/* Footer Text */}
                <div className="mt-16 border-t border-slate-800 pt-8">
                    <p className="text-xs leading-6 text-slate-500">
                        R&C Infra Engineers
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                        Engineering a stronger future.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default NotFound;
