
import NavbarLeft from "./NavbarLeft";
import NavbarCenter from "./NavbarCenter";
import NavbarRight from "./NavbarRight";

export default function Navbar({
	onToggleSidebar,
	onOpenMobileSidebar,
	onSearch,
	onNotificationsClick,
	notificationCount = 0,
}) {
	return (
		<header className="sticky top-0 z-50 w-full border-b border-slate-300 bg-[#E2E8F0]">
			<div className="flex h-16 items-center gap-3 px-3 md:gap-4 md:px-6">

				<NavbarLeft
					brandName="R&C Infra"
					tagline="Building Trust, Creating Value"
					logoUrl="/images/rc-logo.png"
					onToggleSidebar={onToggleSidebar}
					onOpenMobileSidebar={onOpenMobileSidebar}
				/>

				{/* <NavbarCenter onSearch={onSearch} /> */}

				<div className="ml-auto">
					<NavbarRight
						notificationCount={notificationCount}
						onNotificationsClick={onNotificationsClick}
					/>
				</div>

			</div>
		</header>
	);
}
