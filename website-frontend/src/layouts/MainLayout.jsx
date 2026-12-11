
import { Navbar, Footer } from "../components/layout";

const MainLayout = ({ children }) => {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />

            <main className="w-full flex-1">
                {children}
            </main>

            <Footer />
        </div>
    );
};

export default MainLayout;