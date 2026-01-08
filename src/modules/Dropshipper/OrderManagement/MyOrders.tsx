import React from 'react';
import { Package, Search, Filter, MoreHorizontal, Eye, Truck } from 'lucide-react';

export const MyOrders: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}>Order Management</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Track and fulfill your customer orders from all connected stores.</p>
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {['All Orders', 'Processing', 'Shipped', 'Delivered', 'Issues'].map(tab => (
                            <button key={tab} className="btn-ghost" style={{
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                color: tab === 'All Orders' ? 'var(--primary)' : 'var(--text-muted)',
                                borderBottom: tab === 'All Orders' ? '2px solid var(--primary)' : 'none',
                                borderRadius: '0',
                                padding: '0.5rem 0'
                            }}>
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.8rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input placeholder="Search orders..." style={{ padding: '0.6rem 1rem 0.6rem 2.5rem', fontSize: '0.85rem', width: '250px' }} />
                        </div>
                        <button className="btn btn-ghost" style={{ padding: '0.6rem', border: '1px solid #f1f5f9' }}><Filter size={18} /></button>
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', background: '#f8fafc', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                            <th style={{ padding: '1.2rem' }}>Order ID</th>
                            <th>Date</th>
                            <th>Customer</th>
                            <th>Store</th>
                            <th>Fulfillment Status</th>
                            <th>Total</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            { id: '#DS-8842', date: 'Oct 24, 2025', cust: 'Fahim Ahmed', store: 'Gadget Shop', status: 'Processing', total: '৳ 2,450' },
                            { id: '#DS-8843', date: 'Oct 24, 2025', cust: 'Sarah Khan', store: 'Fashion Hub', status: 'Shipped', total: '৳ 5,120' },
                            { id: '#DS-8844', date: 'Oct 23, 2025', cust: 'Tanvir Hasan', store: 'Gadget Shop', status: 'Delivered', total: '৳ 1,800' },
                            { id: '#DS-8845', date: 'Oct 23, 2025', cust: 'Nadia Islam', store: 'Daraz Store', status: 'On Hold', total: '৳ 3,290' },
                        ].map((row, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem' }}>
                                <td style={{ padding: '1.2rem', fontWeight: 700 }}>{row.id}</td>
                                <td>{row.date}</td>
                                <td style={{ fontWeight: 600 }}>{row.cust}</td>
                                <td>{row.store}</td>
                                <td>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '50px',
                                        fontSize: '0.7rem',
                                        fontWeight: 700,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        background: row.status === 'Processing' ? 'var(--primary)11' : row.status === 'Shipped' ? 'var(--info)11' : row.status === 'Delivered' ? 'var(--success)11' : 'var(--warning)11',
                                        color: row.status === 'Processing' ? 'var(--primary)' : row.status === 'Shipped' ? 'var(--info)' : row.status === 'Delivered' ? 'var(--success)' : 'var(--warning)'
                                    }}>
                                        {row.status === 'Processing' && <Package size={12} />}
                                        {row.status === 'Shipped' && <Truck size={12} />}
                                        {row.status}
                                    </span>
                                </td>
                                <td style={{ fontWeight: 700 }}>{row.total}</td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-ghost" style={{ padding: '0.4rem' }}><Eye size={16} /></button>
                                        <button className="btn btn-ghost" style={{ padding: '0.4rem' }}><MoreHorizontal size={16} /></button>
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
