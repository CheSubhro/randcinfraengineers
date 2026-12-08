import { useState } from "react";
import { Navigate, useNavigate, useLocation } from "react-router-dom";

import LoginForm from "@/features/auth/LoginForm";
import { login } from "@/store/authSlice";
import useAuth from "@/hooks/useAuth";

export default function Login() {
	const navigate = useNavigate();
	const location = useLocation();

	const isAuthenticated = useAuth((state) => state.isAuthenticated);

	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");

	const successMessage = location.state?.message;

	if (isAuthenticated) {
		return <Navigate to="/dashboard" replace />;
	}

	const handleLogin = async (credentials) => {
		setError("");
		setIsLoading(true);

		try {
			await login(credentials);
			navigate("/dashboard", { replace: true });
		} catch (error) {
			setError(
				error.response?.data?.message ||
				"Unable to login. Please try again."
			);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
			<div className="w-full max-w-md">
				<div
					className="relative mb-8 overflow-hidden rounded-2xl bg-cover bg-center px-5 py-8 text-center"
					style={{
						backgroundImage: "url('/images/login-bg.jpg')",
					}}
				>
					{/* Background Overlay */}
					<div className="absolute inset-0 bg-slate-950/55" />

					{/* Logo */}
					<div className="relative z-10">
						<div className="mx-auto mb-5 flex size-20 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white shadow-xl">
							<img
								src="/images/rc-logo.png"
								alt="R&C Infra Logo"
								className="h-full w-full rounded-full object-contain p-1"
							/>
						</div>

						<h1 className="text-2xl font-bold tracking-tight text-white">
							R&C Infra
						</h1>

						<p className="mt-1 text-sm font-medium text-slate-100">
							Building Trust, Creating Value
						</p>
					</div>
				</div>

				<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
					<div className="mb-7">
						<h2 className="text-2xl font-bold tracking-tight text-slate-900">
							Welcome Back
						</h2>

						<p className="mt-2 text-sm leading-relaxed text-slate-600">
							Sign in to access your administration dashboard.
						</p>
					</div>

					{successMessage && (
						<div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
							{successMessage}
						</div>
					)}

					<LoginForm
						onSubmit={handleLogin}
						isLoading={isLoading}
						error={error}
					/>

					<div className="mt-7 border-t border-slate-200 pt-5">
						<p className="text-center text-xs font-medium text-slate-500">
							Authorized personnel only
						</p>
					</div>
				</div>

				<p className="mt-6 text-center text-xs font-medium text-slate-500">
					© {new Date().getFullYear()} R&C Infra. All rights reserved.
				</p>
			</div>
		</main>
	);
}