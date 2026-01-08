import React from 'react';
import { DropshipperSidebar } from '../modules/Dropshipper/components/DropshipperSidebar';
import { DropshipperHeader } from '../modules/Dropshipper/components/DropshipperHeader';
import { Outlet } from 'react-router-dom';

export const DropshipperLayout: React.FC = () => {
    return (
        <div className="grid-cols-dashboard">
            <DropshipperSidebar />
            <main style={{ padding: '0', display: 'flex', flexDirection: 'column' }}>
                <DropshipperHeader />
                <div style={{ padding: '2rem', overflowY: 'auto', flex: 1 }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
