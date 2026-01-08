import React, { useState } from 'react';
import { Sidebar } from '../modules/Common/components/Sidebar';
import { Header } from '../modules/Common/components/Header';
import { Outlet } from 'react-router-dom';
import { SupportWidget } from '../modules/Common/components/SupportWidget';

export const AdminLayout: React.FC = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="grid-cols-dashboard">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />
            <main style={{ padding: '0', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '100vw' }}>
                <Header onMenuClick={() => setIsSidebarOpen(true)} />
                <div style={{ padding: '2rem', overflowY: 'auto', flex: 1, overflowX: 'hidden' }}>
                    <Outlet />
                </div>
            </main>
            <SupportWidget />
        </div>
    );
};
