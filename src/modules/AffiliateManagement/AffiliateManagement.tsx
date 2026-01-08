import React from 'react';
import {
    Users,
    TrendingUp,
    ArrowUpRight,
    Clock,
    Filter,
    Search,
    Link as LinkIcon,
    Award
} from 'lucide-react';

export const AffiliateManagement: React.FC = () => {
    const affiliates = [
        { id: 'AFF-001', name: 'Zayed Khan', sales: '৳ 450,000', commission: '৳ 22,500', status: 'Active', rank: 'Platinum' },
        { id: 'AFF-002', name: 'Nusrat Jahan', sales: '৳ 120,500', commission: '৳ 6,025', status: 'Active', rank: 'Gold' },
        { id: 'AFF-003', name: 'Karim Ullah', sales: '৳ 85,000', commission: '৳ 4,250', status: 'Pending', rank: 'Silver' },
        { id: 'AFF-004', name: 'Sabina Akter', sales: '৳ 310,000', commission: '৳ 15,500', status: 'Active', rank: 'Gold' },
    ];

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Affiliate Network</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage referral partners, tiered commissions, and payouts</p>
                </div>
                <button className="btn btn-primary" style={{ padding: '0.8rem 1.8rem', borderRadius: '12px' }}>
                    <LinkIcon size={18} />
                    Generate Invite Link
                </button>
            </div>

            {/* KPI Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Total Affiliates', value: '1,248', icon: Users, color: 'var(--primary)' },
                    { label: 'Network Sales', value: '৳ 12.4M', icon: TrendingUp, color: 'var(--success)' },
                    { label: 'Pending Payouts', value: '৳ 842,000', icon: Clock, color: 'var(--warning)' },
                    { label: 'Active Campaigns', value: '14', icon: Award, color: 'var(--secondary)' },
                ].map((stat, i) => (
                    <div key={i} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: stat.color + '11', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <stat.icon size={20} color={stat.color} />
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success)' }}>+8% ↑</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</p>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.2rem' }}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                        <Users size={20} color="var(--primary)" />
                        Partner Performance
                    </h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input placeholder="Search partner..." style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', fontSize: '0.85rem', width: '250px' }} />
                        </div>
                        <button className="btn btn-ghost" style={{ padding: '0.6rem', border: '1px solid #f1f5f9' }}><Filter size={18} /></button>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', background: '#f8fafc', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                <th style={{ padding: '1.2rem' }}>Partner ID</th>
                                <th>Name</th>
                                <th>Sales Volume</th>
                                <th>Tier / Rank</th>
                                <th>Total Commission</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {affiliates.map((aff, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem' }}>
                                    <td style={{ padding: '1.2rem', fontWeight: 700, color: 'var(--primary)' }}>{aff.id}</td>
                                    <td style={{ fontWeight: 600 }}>{aff.name}</td>
                                    <td style={{ fontWeight: 700 }}>{aff.sales}</td>
                                    <td>
                                        <span style={{
                                            padding: '4px 10px',
                                            borderRadius: '50px',
                                            fontSize: '0.7rem',
                                            fontWeight: 700,
                                            background: aff.rank === 'Platinum' ? 'var(--secondary)11' : '#f1f5f9',
                                            color: aff.rank === 'Platinum' ? 'var(--secondary)' : 'var(--text-muted)'
                                        }}>
                                            {aff.rank}
                                        </span>
                                    </td>
                                    <td style={{ fontWeight: 700, color: 'var(--success)' }}>{aff.commission}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: aff.status === 'Active' ? 'var(--success)' : 'var(--warning)' }} />
                                            {aff.status}
                                        </div>
                                    </td>
                                    <td>
                                        <button className="btn btn-ghost" style={{ padding: '0.4rem' }}>
                                            <ArrowUpRight size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
