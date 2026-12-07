
import { LayoutGrid } from "lucide-react";

export default function SidebarHeader({ collapsed }) {
    return (
        <div className="px-3 pb-3 pt-5">
            {collapsed ? (
                <div className="flex justify-center">
                    <LayoutGrid className="size-5 text-slate-600" />
                </div>
            ) : (
                <p className="px-2 text-[13px] font-semibold uppercase tracking-wider text-slate-600">
                    Main Menu
                </p>
            )}
        </div>
    );
}
