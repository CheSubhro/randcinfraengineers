
import { Menu, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NavbarLeft({
    brandName = "R&C Infra",
    tagline = "Building Trust, Creating Value",
    logoUrl = "",
    onToggleSidebar,
    onOpenMobileSidebar,
}) {
    return (
        <div className="flex h-16 shrink-0 items-center gap-2">

            {/* Desktop Sidebar Toggle */}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onToggleSidebar}
                aria-label="Toggle sidebar"
                className="hidden md:inline-flex"
            >
                <PanelLeft className="size-5" />
            </Button>

            {/* Mobile Sidebar Toggle */}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onOpenMobileSidebar}
                aria-label="Open navigation menu"
                className="md:hidden"
            >
                <Menu className="size-5" />
            </Button>

            {/* Logo + Brand Name + Tagline */}
            <div className="flex min-w-0 items-center gap-2.5">

                {/* Round Logo */}
                <div className="size-11 shrink-0 overflow-hidden rounded-full border border-slate-300 bg-white p-0.5 shadow-sm">
                    {logoUrl ? (
                        <img
                            src={logoUrl}
                            alt={`${brandName} logo`}
                            className="size-full rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex size-full items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-white">
                            RC
                        </div>
                    )}
                </div>

                {/* Brand Name and Tagline */}
                <div className="flex min-w-0 flex-col justify-center">
                    <span className="truncate text-base font-bold leading-tight tracking-tight text-slate-900">
                        {brandName}
                    </span>

                    <span className="truncate text-[10px] font-medium leading-tight tracking-wide text-slate-600">
                        {tagline}
                    </span>
                </div>

            </div>
        </div>
    );
}
