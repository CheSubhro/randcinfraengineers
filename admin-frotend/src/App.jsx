import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";
import Login from "@/pages/Login";
import Profile from "@/pages/Profile";
import ChangePassword from "@/pages/ChangePassword";
import Categories from "@/pages/Categories";
import Posts from "@/pages/Posts";
import PostForm from "@/pages/PostForm";
import Tags from "@/pages/Tags";
import Pages from "@/pages/Pages";
import PageForm from "@/pages/PageForm";
import JobOpenings from "@/pages/JobOpenings";
import JobOpeningForm from "@/pages/JobOpeningForm";
import Applications from "@/pages/Applications";
import ApplicationDetails from "@/pages/ApplicationDetails";
import Subscribers from "@/pages/Subscribers";
import Comments from "@/pages/Comments";
import Dashboard from "@/pages/Dashboard";
import HelpSupport from "@/pages/HelpSupport";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AuthInitializer from "@/components/auth/AuthInitializer";

const withLayout = (Component) => (
    <ProtectedRoute>
        <MainLayout>{Component}</MainLayout>
    </ProtectedRoute>
);


function App() {
    return (
        <BrowserRouter>
            <AuthInitializer>
                <Routes>
                    {/* Public Route */}
                    <Route path="/login" element={<Login />} />

                    {/* Protected Routes */}
                    <Route path="/dashboard" element={withLayout(<Dashboard />)} />
                    <Route path="/help-support" element={withLayout(<HelpSupport />)} />
                    <Route path="/profile" element={withLayout(<Profile />)} />
                    <Route path="/change-password" element={withLayout(<ChangePassword />)} />
                    <Route path="/categories" element={withLayout(<Categories />)} />
                    <Route path="/tags" element={withLayout(<Tags />)} />
                    <Route path="/subscribers" element={withLayout(<Subscribers />)} />
                    <Route path="/comments" element={withLayout(<Comments />)} />

                    {/* Posts Routes */}
                    <Route path="/posts" element={withLayout(<Posts />)} />
                    <Route path="/posts/new" element={withLayout(<PostForm />)} />
                    <Route path="/posts/:id/edit" element={withLayout(<PostForm />)} />

                    {/* Pages Routes */}
                    <Route path="/pages" element={withLayout(<Pages />)} />
                    <Route path="/pages/new" element={withLayout(<PageForm />)} />
                    <Route path="/pages/:id/edit" element={withLayout(<PageForm />)} />

                    {/* Careers Routes */}
                    <Route path="/careers/jobs" element={withLayout(<JobOpenings />)} />
                    <Route path="/careers/jobs/new" element={withLayout(<JobOpeningForm />)} />
                    <Route path="/careers/jobs/:id/edit" element={withLayout(<JobOpeningForm />)} />
                    <Route path="/careers/applications" element={withLayout(<Applications />)} />
                    <Route path="/careers/applications/:id" element={withLayout(<ApplicationDetails />)} />

                    {/* Redirects & Fallback */}
                    <Route path="/" element={<Navigate to="/login" replace />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </AuthInitializer>
        </BrowserRouter>
    );
}

export default App;