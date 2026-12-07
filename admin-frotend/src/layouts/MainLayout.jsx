
import React from 'react';
import { Navbar, Footer } from '../components/layout/index'; 

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6">
                {children}
            </main>
        </div>
    );
};

export default MainLayout;