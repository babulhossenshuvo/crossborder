import React from 'react';
import {
    Search,
    Filter,
    MoreVertical,
    ExternalLink,
    RefreshCw,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

export const SourcingManagement: React.FC = () => {

    const sourcedProducts = [
        {
            id: 'SRC-001',
            name: 'Premium Wireless Headphones',
            platform: '1688',
            status: 'Verified',
            supplier: 'Shenzhen Audio Co.',
            cost: '¥ 85.00',
            date: '2023-11-20',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'
        },
        {
            id: 'SRC-002',
            name: 'Smart Fitness Watch Series 5',
            platform: 'AliExpress',
            status: 'Pending',
            supplier: 'Global Tech Store',
            cost: '$ 24.50',
            date: '2023-11-19',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80'
        },
        {
            id: 'SRC-003',
            name: 'Minimalist Leather Backpack',
            platform: 'Taobao',
            status: 'Verified',
            supplier: 'Style Bags Factory',
            cost: '¥ 120.00',
            date: '2023-11-18',
            image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&q=80'
        },
        {
            id: 'SRC-004',
            name: 'Bamboo Cutlery Set',
            platform: 'Alibaba',
            status: 'Rejected',
            supplier: 'EcoHome Supplies',
            cost: '$ 3.20',
            date: '2023-11-15',
            image: 'https://images.unsplash.com/photo-1584346133934-a3afd2a3d996?w=100&q=80'
        },
        {
            id: 'SRC-005',
            name: 'Industrial LED Desk Lamp',
            platform: 'Made In China',
            status: 'Verified',
            supplier: 'Lighting Pros Ltd.',
            cost: '$ 12.00',
            date: '2023-11-12',
            image: 'https://images.unsplash.com/photo-1507473888900-52e1adad54cd?w=100&q=80'
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Verified': return 'var(--success)';
            case 'Pending': return 'var(--warning)';
            case 'Rejected': return 'var(--error)';
            default: return 'var(--text-muted)';
        }
    };

    const getPlatformColor = (platform: string) => {
        switch (platform) {
            case 'AliExpress': return '#F97316';
            case '1688': return '#EA580C';
            case 'Taobao': return '#F9aa33'; // Orange
            case 'Alibaba': return '#F59E0B';
            case 'Made In China': return '#DC2626';
            default: return '#64748B';
        }
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Sourcing Manager</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage and track your products sourced from global marketplaces.</p>
                </div>
                <button className="btn btn-primary" style={{ borderRadius: '12px' }}>
                    <RefreshCw size={18} /> Sync All Statuses
                </button>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Total Sourced', value: '1,240', change: '+12%', color: 'var(--primary)' },
                    { label: 'Pending Review', value: '45', change: '-5', color: 'var(--warning)' },
                    { label: 'Verified Items', value: '980', change: '+24', color: 'var(--success)' },
                    { label: 'Rejected', value: '25', change: '+2', color: 'var(--error)' },
                ].map((stat, i) => (
                    <div key={i} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>{stat.label}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                            <h3 style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>{stat.value}</h3>
                            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: stat.color }}>{stat.change}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters & Actions */}
            <div className="card" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        placeholder="Search by product name, ID or supplier..."
                        style={{
                            width: '90%',
                            padding: '0.6rem 0.6rem 0.6rem 2.5rem',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '0.9rem'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['1688', 'Taobao', 'AliExpress', 'Alibaba'].map(platform => (
                        <button key={platform} className="btn-ghost" style={{ fontSize: '0.85rem', padding: '0.5rem 1rem', border: '1px solid #e2e8f0' }}>
                            {platform}
                        </button>
                    ))}
                </div>

                <div style={{ width: '1px', height: '24px', background: '#e2e8f0' }}></div>

                <button className="btn-ghost" style={{ gap: '0.5rem' }}>
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* Products List */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
                    <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                        <tr>
                            <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>Product Details</th>
                            <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>Platform</th>
                            <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>Supplier</th>
                            <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>Cost Price</th>
                            <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>Status</th>
                            <th style={{ textAlign: 'left', padding: '1rem 1.5rem', fontWeight: 700, color: 'var(--text-muted)' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sourcedProducts.map((product) => (
                            <tr key={product.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <img src={product.image} alt={product.name} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} />
                                        <div>
                                            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{product.name}</p>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {product.id} • {product.date}</p>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <span style={{
                                        color: getPlatformColor(product.platform),
                                        fontWeight: 700,
                                        background: `${getPlatformColor(product.platform)}11`,
                                        padding: '4px 10px',
                                        borderRadius: '50px',
                                        fontSize: '0.8rem'
                                    }}>
                                        {product.platform}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem 1.5rem', color: '#64748b' }}>{product.supplier}</td>
                                <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>{product.cost}</td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {product.status === 'Verified' && <CheckCircle size={16} color="var(--success)" />}
                                        {product.status === 'Pending' && <AlertCircle size={16} color="var(--warning)" />}
                                        <span style={{ color: getStatusColor(product.status), fontWeight: 600 }}>{product.status}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '1rem 1.5rem' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn-ghost" style={{ padding: '0.5rem', color: 'var(--primary)' }}>
                                            <ExternalLink size={18} />
                                        </button>
                                        <button className="btn-ghost" style={{ padding: '0.5rem' }}>
                                            <MoreVertical size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'center' }}>
                    <button className="btn-ghost" style={{ fontSize: '0.9rem' }}>View All Products</button>
                </div>
            </div>
        </div>
    );
};
