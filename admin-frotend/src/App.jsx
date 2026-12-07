
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "@/components/common";
import MainLayout from "@/layouts/MainLayout";

function App() {
    return (
        <BrowserRouter>
            <ErrorBoundary>
                <MainLayout>
                    <h1 className="text-xl font-semibold tracking-tight">
                        Welcome to Admin Panel
                    </h1>
                </MainLayout>
            </ErrorBoundary>
        </BrowserRouter>
    );
}

export default App;
