
import { BrowserRouter } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";

function App() {
    return (
        <BrowserRouter>
                <MainLayout>
                    <h1 className="text-xl font-semibold tracking-tight">
                        Welcome to Admin Panel
                    </h1>
                </MainLayout>
        </BrowserRouter>
    );
}

export default App;
