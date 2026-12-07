

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import Navbar from "@/components/layout/Navbar/Navbar";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import Footer from "@/components/layout/Footer/Footer";

import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

const MainLayout = ({ children }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const location = useLocation();

    // Close mobile sidebar after route changes
    useEffect(() => {
        setMobileSidebarOpen(false);
    }, [location.pathname]);

    // Desktop sidebar toggle
    const toggleSidebar = () => {
        setSidebarCollapsed((current) => !current);
    };

    // Mobile sidebar close
    const closeMobileSidebar = () => {
        setMobileSidebarOpen(false);
    };

    return (
        <div className="flex min-h-screen flex-col bg-background">

            {/* Navbar */}
            <Navbar
                onToggleSidebar={toggleSidebar}
                onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
            />

            <div className="flex min-h-[calc(100vh-4rem)] flex-1">

                {/* Desktop Sidebar */}
                <Sidebar collapsed={sidebarCollapsed} />

                {/* Mobile Sidebar Drawer */}
                <Sheet
                    open={mobileSidebarOpen}
                    onOpenChange={setMobileSidebarOpen}
                >
                    <SheetContent
                        side="left"
                        className="w-72 gap-0 p-0 sm:max-w-72"
                    >
                        <SheetHeader className="sr-only">
                            <SheetTitle>Navigation Menu</SheetTitle>
                        </SheetHeader>

                        <Sidebar
                            mobile
                            onNavigate={closeMobileSidebar}
                        />
                    </SheetContent>
                </Sheet>

                {/* Main Content + Footer */}
                <div className="flex min-w-0 flex-1 flex-col">

                    <main className="min-w-0 flex-1 px-4 py-6 md:px-6">
                        {children}
                    </main>

                    <Footer />

                </div>
            </div>
        </div>
    );
};

export default MainLayout;
