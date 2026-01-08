import React, { useState } from 'react';
import {
    Users,
    Search,
    Filter,
    MoreVertical,
    TrendingUp,
    Shield,
    CheckCircle,
    Mail
} from 'lucide-react';

export const DropshipperList: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const dropshippers = [
        {
            id: 'DSP-001',
            name: 'Ahmed Retail Group',
            owner: 'Ahmed Khan',
            email: 'ahmed@example.com',
            status: 'Active',
            stores: 4,
            revenue: '৳ 450,200',
            rating: 4.8,
            joined: '12 Jan 2024'
        },
        {
            id: 'DSP-002',
            name: 'Dhaka Gadgets',
            owner: 'Rahim Uddin',
            email: 'rahim@example.com',
            status: 'Active',
            stores: 2,
            revenue: '৳ 120,500',
            rating: 4.5,
            joined: '15 Feb 2024'
        },
        {
            id: 'DSP-003',
            name: 'Fashion Forward BD',
            owner: 'Sarah Rahman',
            email: 'sarah@example.com',
            status: 'Pending',
            stores: 1,
            revenue: '৳ 0',
            rating: 0,
            joined: '02 Mar 2024'
        },
        {
            id: 'DSP-004',
            name: 'Chittagong Mart',
            owner: 'Kabir Hossain',
            email: 'kabir@example.com',
            status: 'Suspended',
            stores: 5,
            revenue: '৳ 890,000',
            rating: 3.9,
            joined: '10 Nov 2023'
        },
        {
            id: 'DSP-005',
            name: 'Sylhet Organic',
            owner: 'Nusrat Jahan',
            email: 'nusrat@example.com',
            status: 'Active',
            stores: 3,
            revenue: '৳ 340,100',
            rating: 4.9,
            joined: '22 Dec 2023'
        }
    ];

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 800 }}>Dropshipper Network</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage certified dropshippers and monitor their performance.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost" style={{ border: '1px solid var(--glass-border)' }}>Export List</button>
                    <button className="btn btn-primary">
                        <Users size={18} /> Approve New Request
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Total Dropshippers', value: '1,240', sub: '+12% this month', icon: Users, color: 'var(--primary)' },
                    { label: 'Total Revenue', value: '৳ 45.2M', sub: 'Gross Merchandise Value', icon: TrendingUp, color: 'var(--success)' },
                    { label: 'Active Stores', value: '3,890', sub: 'Across 5 platforms', icon: CheckCircle, color: '#f59e0b' },
                    { label: 'Pending Review', value: '24', sub: 'Requires action', icon: Shield, color: 'var(--error)' },
                ].map((stat, i) => (
                    <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ padding: '0.8rem', background: `${stat.color}15`, borderRadius: '12px', color: stat.color }}>
                                <stat.icon size={24} />
                            </div>
                        </div>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.5rem' }}>{stat.value}</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stat.label}</p>
                        <p style={{ fontSize: '0.75rem', color: stat.color, fontWeight: 600 }}>{stat.sub}</p>
                    </div>
                ))}
            </div>

            {/* List Section */}
            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            placeholder="Search dropshippers..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem 0.75rem 0.75rem 2.8rem',
                                borderRadius: '8px',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--bg-main)',
                                color: 'white'
                            }}
                        />
                    </div>
                    <button className="btn btn-ghost" style={{ gap: '0.5rem' }}>
                        <Filter size={18} /> Filters
                    </button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: 'var(--bg-secondary)' }}>
                        <tr>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Dropshipper Info</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Status</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Stores</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Revenue</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Rating</th>
                            <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dropshippers.map((item) => (
                            <tr key={item.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <td style={{ padding: '1.2rem 1.5rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.name}</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            {item.owner} • {item.id}
                                        </span>
                                    </div>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '50px',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        background: item.status === 'Active' ? 'var(--success)11' : item.status === 'Pending' ? 'var(--warning)11' : 'var(--error)11',
                                        color: item.status === 'Active' ? 'var(--success)' : item.status === 'Pending' ? 'var(--warning)' : 'var(--error)'
                                    }}>
                                        {item.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{item.stores}</td>
                                <td style={{ padding: '1rem 1.5rem', fontWeight: 700 }}>{item.revenue}</td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <span style={{ fontWeight: 700 }}>{item.rating > 0 ? item.rating : '-'}</span>
                                        {item.rating > 0 && <span style={{ color: '#f59e0b' }}>★</span>}
                                    </div>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn-ghost" style={{ padding: '6px' }} title="Contact">
                                            <Mail size={16} />
                                        </button>
                                        <button className="btn-ghost" style={{ padding: '6px' }} title="Details">
                                            <MoreVertical size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
