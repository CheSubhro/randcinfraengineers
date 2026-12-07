

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";
import Login from "@/pages/Login";
import Profile from "@/pages/Profile";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Route */}
                <Route path="/login" element={<Login />} />

                {/* Dashboard Layout */}
                <Route
                path="/dashboard"
                element={
                    <MainLayout>
                    <h1 className="text-xl font-semibold tracking-tight">
                        Welcome to Admin Panel
                    </h1>
                    </MainLayout>
                }
                />
                <Route path="/profile" element={
                        <MainLayout>
                            <Profile />
                        </MainLayout>
                    }
                />

                {/* Default Route */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Not Found */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
