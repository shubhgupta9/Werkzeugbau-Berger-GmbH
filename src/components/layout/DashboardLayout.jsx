import React from 'react';
import { TopNav } from './TopNav';

export function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <TopNav />
            <main className="flex-1 p-4 md:p-6 overflow-hidden flex flex-col">
                {children}
            </main>
        </div>
    );
}
