

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="border-t border-slate-200 bg-white px-4 py-4 md:px-6">
			<div className="flex flex-col items-center justify-between gap-2 text-[13px] font-medium text-slate-600 sm:flex-row">
				<p>
					© {currentYear} R&C Infra. All rights reserved.
				</p>

				<p>
					Powered by{" "}
					<span className="font-semibold text-slate-800">
						R&C Infra
					</span>
					<span className="mx-2 text-slate-400">·</span>
					<span className="text-slate-600">
						Version 1.0.0
					</span>
				</p>
			</div>
		</footer>
	);
}
