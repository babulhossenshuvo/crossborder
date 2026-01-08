import React from 'react';
import {
    Truck, Printer,
    Filter, ArrowRight,
    AlertCircle, RefreshCw
} from 'lucide-react';

export const FulfillmentHub: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Fulfillment Loop</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Order queue, courier dispatch, and RTO management</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn btn-ghost">
                        <Printer size={18} /> Bulk Print Labels
                    </button>
                    <button className="btn btn-primary">
                        <Truck size={18} /> Push to Courier
                    </button>
                </div>
            </div>

            <div className="grid-cols-2-sidebar-responsive" style={{ gap: '2rem' }}>
                {/* Order Queue */}
                <div className="card" style={{ overflowX: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {['All Orders', 'Ready to Ship', 'Pending CN Stock', 'RTO Cases'].map((tab, i) => (
                                <button
                                    key={i}
                                    className="btn-ghost"
                                    style={{
                                        border: 'none',
                                        fontSize: '0.9rem',
                                        color: i === 1 ? 'var(--primary)' : 'var(--text-muted)',
                                        fontWeight: i === 1 ? 600 : 400
                                    }}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="glass" style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Filter size={14} /> Filter
                        </div>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                <th style={{ padding: '1rem' }}>Order Information</th>
                                <th>Source</th>
                                <th>Courier</th>
                                <th>Status</th>
                                <th>Time In Queue</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { id: '#ORD-8821', product: 'Premium Sneaker v2', source: 'FashionBD', courier: 'Pathao', status: 'Ready', time: '2h' },
                                { id: '#ORD-8822', product: 'Wireless Mouse', source: 'Urban Cart', courier: 'RedX', status: 'Awaiting CN', time: '14h' },
                                { id: '#ORD-8823', product: 'RGB Keyboard', source: 'Gadget Freak', courier: 'Steadfast', status: 'Ready', time: '5h' },
                                { id: '#ORD-8824', product: 'Monitor Arm', source: 'TechHub', courier: 'Pathao', status: 'Problem', time: '2d' },
                            ].map((order, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>
                                    <td style={{ padding: '1.2rem 1rem' }}>
                                        <p style={{ fontWeight: 600 }}>{order.id}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.product}</p>
                                    </td>
                                    <td><span style={{ fontSize: '0.85rem' }}>{order.source}</span></td>
                                    <td><span className="glass" style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem' }}>{order.courier}</span></td>
                                    <td>
                                        <span style={{
                                            fontSize: '0.8rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px',
                                            color: order.status === 'Ready' ? 'var(--success)' : order.status === 'Problem' ? 'var(--error)' : 'var(--warning)'
                                        }}>
                                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
                                            {order.status}
                                        </span>
                                    </td>
                                    <td><span style={{ color: 'var(--text-muted)' }}>{order.time}</span></td>
                                    <td>
                                        <button className="btn-ghost" style={{ padding: '6px' }}><ArrowRight size={14} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Courier Panel & RTO */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Truck size={18} color="var(--primary)" />
                            Courier Health
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { name: 'Pathao', quota: '45/100', status: 'Healthy' },
                                { name: 'RedX', quota: '12/50', status: 'Delayed' },
                                { name: 'Steadfast', quota: '98/200', status: 'Healthy' }
                            ].map((c, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                                    <span>{c.name}</span>
                                    <div style={{ textAlign: 'right' }}>
                                        <p style={{ fontWeight: 600 }}>{c.quota}</p>
                                        <span style={{ fontSize: '0.7rem', color: c.status === 'Healthy' ? 'var(--success)' : 'var(--error)' }}>{c.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="btn-ghost" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }}>
                            <RefreshCw size={14} /> Sync RTO Status
                        </button>
                    </div>

                    <div className="card" style={{ background: 'var(--error)11', borderColor: 'var(--error)33' }}>
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--error)' }}>
                            <AlertCircle size={18} />
                            Priority Issues
                        </h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            4 orders have been in "Awaiting CN" for more than 7 days.
                        </p>
                        <button className="btn" style={{ background: 'var(--error)', color: 'white', width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>
                            Escalate Sourcing
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
