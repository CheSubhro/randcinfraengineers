
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginForm({onSubmit,isLoading = false,error = "",}) {
	
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);

	const handleSubmit = (event) => {
		event.preventDefault();

		onSubmit({
		email: email.trim(),
		password,
		});
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-5">
		{error && (
			<div
			role="alert"
			className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
			>
			{error}
			</div>
		)}

		<div className="space-y-2">
			<Label
			htmlFor="email"
			className="text-sm font-semibold text-slate-700"
			>
			Email Address
			</Label>

			<Input
			id="email"
			type="email"
			placeholder="admin@example.com"
			value={email}
			onChange={(event) => setEmail(event.target.value)}
			autoComplete="username"
			required
			disabled={isLoading}
			className="h-12 rounded-xl border-slate-300 bg-white px-4 text-sm"
			/>
		</div>

		<div className="space-y-2">
			<Label
			htmlFor="password"
			className="text-sm font-semibold text-slate-700"
			>
			Password
			</Label>

			<div className="relative">
			<Input
				id="password"
				type={showPassword ? "text" : "password"}
				placeholder="Enter your password"
				value={password}
				onChange={(event) => setPassword(event.target.value)}
				autoComplete="current-password"
				required
				disabled={isLoading}
				className="h-12 rounded-xl border-slate-300 bg-white px-4 pr-16 text-sm"
			/>

			<button
				type="button"
				onClick={() => setShowPassword((current) => !current)}
				className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-600 hover:text-slate-950"
			>
				{showPassword ? "Hide" : "Show"}
			</button>
			</div>
		</div>

		<Button
			type="submit"
			disabled={isLoading || !email.trim() || !password}
			className="h-12 w-full rounded-xl bg-slate-800 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
		>
			{isLoading ? "Signing in..." : "Sign In"}
		</Button>
		</form>
	);
}
