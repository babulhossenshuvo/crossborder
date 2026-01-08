import React from 'react';
import {
    Package,
    TrendingUp,
    DollarSign,
    ShoppingBag
} from 'lucide-react';

export const DropshipperDashboard: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Welcome back, Partner!</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Here's what's happening with your stores today.</p>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                {[
                    { label: 'Total Sales', value: '৳ 124,500', icon: TrendingUp, color: 'var(--primary)' },
                    { label: 'Active Orders', value: '24', icon: Package, color: 'var(--warning)' },
                    { label: 'Wallet Balance', value: '৳ 15,200', icon: DollarSign, color: 'var(--success)' },
                    { label: 'Connected Stores', value: '3', icon: ShoppingBag, color: 'var(--secondary)' },
                ].map((stat, i) => (
                    <div key={i} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: stat.color + '11', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <stat.icon size={20} color={stat.color} />
                            </div>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>{stat.label}</p>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '0.2rem' }}>{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Recent Orders Table Preview */}
            <div className="card">
                <h3 style={{ marginBottom: '1.5rem', fontWeight: 700 }}>Recent Orders</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.8rem', borderBottom: '1px solid #f1f5f9' }}>
                            <th style={{ padding: '1rem 0' }}>Order ID</th>
                            <th>Product</th>
                            <th>Customer</th>
                            <th>Status</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { id: '#ORD-9921', prod: 'Wireless Earbuds', cust: 'Rahim A.', status: 'Processing', amt: '৳ 1,200' },
                            { id: '#ORD-9922', prod: 'Smart Watch Gen 5', cust: 'Karim U.', status: 'Shipped', amt: '৳ 3,500' },
                            { id: '#ORD-9923', prod: 'Leather Bag', cust: 'Nusrat J.', status: 'Pending', amt: '৳ 2,100' },
                        ].map((row, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.9rem' }}>
                                <td style={{ padding: '1.2rem 0', fontWeight: 700 }}>{row.id}</td>
                                <td>{row.prod}</td>
                                <td>{row.cust}</td>
                                <td>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '50px',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        background: row.status === 'Shipped' ? 'var(--success)11' : row.status === 'Pending' ? 'var(--warning)11' : 'var(--primary)11',
                                        color: row.status === 'Shipped' ? 'var(--success)' : row.status === 'Pending' ? 'var(--warning)' : 'var(--primary)'
                                    }}>
                                        {row.status}
                                    </span>
                                </td>
                                <td style={{ fontWeight: 700 }}>{row.amt}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
